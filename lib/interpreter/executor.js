import * as acorn from 'acorn';
import useVisualizerStore from '../store';

class ExecutionEngine {
  constructor() {
    this.reset();
  }

  reset() {
    this.callStack = [];
    this.webAPIs = [];
    this.callbackQueue = [];
    this.microtaskQueue = [];
    this.consoleOutput = [];
    this.variables = {};
    this.timerIdCounter = 0;
    this.promiseIdCounter = 0;
    this.isExecuting = false;
    this.eventLoopInterval = null;
  }

  parse(code) {
    try {
      return acorn.parse(code, { ecmaVersion: 2020 });
    } catch (error) {
      throw new Error(`Parse Error: ${error.message}`);
    }
  }

  async execute(code, store) {
    this.reset();
    // Don't reset the store completely - keep console history
    store.setCallStack([]);
    store.setWebAPIs([]);
    store.setCallbackQueue([]);
    store.setMicrotaskQueue([]);
    store.setEventLoopPhase('idle');
    store.setIsRunning(true);
    this.isExecuting = true;

    try {
      const ast = this.parse(code);
      
      // Execute the program
      await this.executeProgram(ast, store);
      
      // Start event loop
      this.startEventLoop(store);
      
    } catch (error) {
      store.addToConsole({
        type: 'error',
        message: error.message
      });
      this.isExecuting = false;
      store.setIsRunning(false);
    }
  }

  async executeProgram(ast, store) {
    for (const statement of ast.body) {
      await this.executeStatement(statement, store);
    }
  }

  async executeStatement(node, store) {
    if (!this.isExecuting) return;

    await this.delay(store);

    switch (node.type) {
      case 'ExpressionStatement':
        return await this.executeExpression(node.expression, store);
      
      case 'VariableDeclaration':
        return await this.executeVariableDeclaration(node, store);
      
      case 'FunctionDeclaration':
        this.variables[node.id.name] = node;
        break;
      
      default:
        break;
    }
  }

  async executeExpression(node, store) {
    await this.delay(store);

    switch (node.type) {
      case 'CallExpression':
        return await this.executeCallExpression(node, store);
      
      case 'Literal':
        return node.value;
      
      case 'Identifier':
        return this.variables[node.name];
      
      case 'ArrowFunctionExpression':
      case 'FunctionExpression':
        return node;
      
      case 'MemberExpression':
        return node;
      
      default:
        return null;
    }
  }

  async executeCallExpression(node, store) {
    const callee = node.callee;
    
    // Handle console.log
    if (callee.type === 'MemberExpression' && 
        callee.object.name === 'console' && 
        callee.property.name === 'log') {
      
      // Add to call stack
      const frame = {
        name: 'console.log',
        type: 'sync',
        id: Math.random().toString(36).substr(2, 9)
      };
      
      store.addToCallStack(frame);
      await this.delay(store);
      
      const args = [];
      for (const arg of node.arguments) {
        const value = await this.evaluateArgument(arg, store);
        args.push(value);
      }
      
      store.addToConsole({
        type: 'log',
        message: args.join(' ')
      });
      
      store.removeFromCallStack();
      await this.delay(store);
      
      return;
    }
    
    // Handle setTimeout
    if (callee.name === 'setTimeout') {
      const frame = {
        name: 'setTimeout',
        type: 'async',
        id: Math.random().toString(36).substr(2, 9)
      };
      
      store.addToCallStack(frame);
      await this.delay(store);
      
      const callback = node.arguments[0];
      const delay = node.arguments[1] ? 
        await this.evaluateArgument(node.arguments[1], store) : 0;
      
      const timerId = ++this.timerIdCounter;
      const apiTask = {
        id: `timer-${timerId}`,
        type: 'setTimeout',
        delay: delay,
        remaining: delay,
        callback: callback,
        startTime: Date.now()
      };
      
      store.addToWebAPIs(apiTask);
      store.removeFromCallStack();
      await this.delay(store);
      
      // Simulate timer countdown
      this.startTimer(apiTask, store);
      
      return;
    }
    
    // Handle Promise.resolve().then()
    if (callee.type === 'MemberExpression') {
      const object = await this.executeExpression(callee.object, store);
      
      if (callee.property.name === 'then' && object && object.isPromise) {
        const callback = node.arguments[0];
        
        const microtask = {
          id: `microtask-${++this.promiseIdCounter}`,
          type: 'promise-then',
          callback: callback,
          name: 'Promise callback'
        };
        
        store.addToMicrotaskQueue(microtask);
        await this.delay(store);
        
        return;
      }
      
      // Handle Promise.resolve()
      if (callee.object.name === 'Promise' && callee.property.name === 'resolve') {
        return { isPromise: true };
      }
    }
    
    return null;
  }

  async executeVariableDeclaration(node, store) {
    for (const declaration of node.declarations) {
      if (declaration.init) {
        const value = await this.executeExpression(declaration.init, store);
        this.variables[declaration.id.name] = value;
      }
    }
  }

  async evaluateArgument(node, store) {
    if (node.type === 'Literal') {
      return node.value;
    } else if (node.type === 'Identifier') {
      return this.variables[node.name] || node.name;
    } else if (node.type === 'TemplateLiteral') {
      return node.quasis[0].value.raw;
    }
    return String(node.value || '');
  }

  startTimer(apiTask, store) {
    const interval = setInterval(() => {
      const elapsed = Date.now() - apiTask.startTime;
      const remaining = Math.max(0, apiTask.delay - elapsed);
      
      // Update the Web API task
      const currentAPIs = useVisualizerStore.getState().webAPIs;
      const updatedAPIs = currentAPIs.map(api => 
        api.id === apiTask.id ? { ...api, remaining } : api
      );
      store.setWebAPIs(updatedAPIs);
      
      if (remaining <= 0) {
        clearInterval(interval);
        
        // Move to callback queue
        store.removeFromWebAPIs(apiTask.id);
        store.addToCallbackQueue({
          id: apiTask.id,
          type: 'timeout-callback',
          callback: apiTask.callback,
          name: 'setTimeout callback'
        });
      }
    }, 50);
  }

  startEventLoop(store) {
    const processEventLoop = async () => {
      const state = useVisualizerStore.getState();
      
      // If call stack is not empty, wait
      if (state.callStack.length > 0) {
        store.setEventLoopPhase('checking-stack');
        return;
      }
      
      // Process all microtasks first (microtasks run until queue is empty)
      if (state.microtaskQueue.length > 0) {
        store.setEventLoopPhase('processing-microtasks');
        await this.delay(store);
        
        const microtask = state.microtaskQueue[0];
        store.removeFromMicrotaskQueue();
        
        // Execute microtask
        await this.executeCallback(microtask, store);
        
        return;
      }
      
      // Process one callback from callback queue
      if (state.callbackQueue.length > 0) {
        store.setEventLoopPhase('processing-tasks');
        await this.delay(store);
        
        const callback = state.callbackQueue[0];
        store.removeFromCallbackQueue();
        
        // Execute callback
        await this.executeCallback(callback, store);
        
        store.incrementLoopIteration();
        return;
      }
      
      // Idle state - check if we should stop
      if (state.webAPIs.length === 0 && 
          state.callbackQueue.length === 0 && 
          state.microtaskQueue.length === 0) {
        store.setEventLoopPhase('idle');
        this.stopEventLoop();
      }
    };
    
    this.eventLoopInterval = setInterval(processEventLoop, 300);
  }

  async executeCallback(task, store) {
    const frame = {
      name: task.name,
      type: 'callback',
      id: task.id
    };
    
    store.addToCallStack(frame);
    await this.delay(store);
    
    // Execute callback body
    if (task.callback) {
      if (task.callback.type === 'ArrowFunctionExpression' ||
          task.callback.type === 'FunctionExpression') {
        
        if (task.callback.body.type === 'BlockStatement') {
          for (const statement of task.callback.body.body) {
            await this.executeStatement(statement, store);
          }
        } else {
          // Expression body
          await this.executeExpression(task.callback.body, store);
        }
      }
    }
    
    store.removeFromCallStack();
    await this.delay(store);
  }

  stopEventLoop() {
    if (this.eventLoopInterval) {
      clearInterval(this.eventLoopInterval);
      this.eventLoopInterval = null;
    }
    this.isExecuting = false;
  }

  delay(store) {
    const state = useVisualizerStore.getState();
    const baseDelay = 800;
    const delayTime = baseDelay / state.speed;
    return new Promise(resolve => setTimeout(resolve, delayTime));
  }
}

export default ExecutionEngine;