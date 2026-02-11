import { create } from 'zustand';

const useVisualizerStore = create((set, get) => ({
  // Execution state
  callStack: [],
  webAPIs: [],
  callbackQueue: [],
  microtaskQueue: [],
  consoleOutput: [],
  
  // Control state
  isRunning: false,
  isPaused: false,
  speed: 1,
  currentStep: 0,
  totalSteps: 0,
  
  // Event loop state
  eventLoopPhase: 'idle', // idle, checking-stack, processing-microtasks, processing-tasks
  loopIteration: 0,
  
  // Code state
  code: `console.log('Start');

setTimeout(() => {
  console.log('Timeout 1');
}, 1000);

Promise.resolve().then(() => {
  console.log('Promise 1');
});

console.log('End');`,
  
  // Actions
  setCallStack: (callStack) => set({ callStack }),
  setWebAPIs: (webAPIs) => set({ webAPIs }),
  setCallbackQueue: (callbackQueue) => set({ callbackQueue }),
  setMicrotaskQueue: (microtaskQueue) => set({ microtaskQueue }),
  
  addToCallStack: (frame) => set((state) => ({ 
    callStack: [...state.callStack, frame] 
  })),
  
  removeFromCallStack: () => set((state) => ({
    callStack: state.callStack.slice(0, -1)
  })),
  
  addToWebAPIs: (api) => set((state) => ({
    webAPIs: [...state.webAPIs, api]
  })),
  
  removeFromWebAPIs: (id) => set((state) => ({
    webAPIs: state.webAPIs.filter(api => api.id !== id)
  })),
  
  addToCallbackQueue: (callback) => set((state) => ({
    callbackQueue: [...state.callbackQueue, callback]
  })),
  
  removeFromCallbackQueue: () => set((state) => ({
    callbackQueue: state.callbackQueue.slice(1)
  })),
  
  addToMicrotaskQueue: (task) => set((state) => ({
    microtaskQueue: [...state.microtaskQueue, task]
  })),
  
  removeFromMicrotaskQueue: () => set((state) => ({
    microtaskQueue: state.microtaskQueue.slice(1)
  })),
  
  addToConsole: (entry) => set((state) => ({
    consoleOutput: [...state.consoleOutput, {
      ...entry,
      timestamp: Date.now(),
      id: Math.random().toString(36).substr(2, 9)
    }]
  })),
  
  clearConsole: () => set({ consoleOutput: [] }),
  
  setEventLoopPhase: (phase) => set({ eventLoopPhase: phase }),
  
  incrementLoopIteration: () => set((state) => ({
    loopIteration: state.loopIteration + 1
  })),
  
  setCode: (code) => set({ code }),
  
  setIsRunning: (isRunning) => set({ isRunning }),
  setIsPaused: (isPaused) => set({ isPaused }),
  setSpeed: (speed) => set({ speed }),
  
  reset: () => set({
    callStack: [],
    webAPIs: [],
    callbackQueue: [],
    microtaskQueue: [],
    consoleOutput: [],
    isRunning: false,
    isPaused: false,
    currentStep: 0,
    totalSteps: 0,
    eventLoopPhase: 'idle',
    loopIteration: 0
  })
}));

export default useVisualizerStore;