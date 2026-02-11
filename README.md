# EventLoop.dev - JavaScript Event Loop Visualizer

An interactive web application that visualizes JavaScript code execution in real-time, showing how the call stack, Web APIs, task queues, and event loop work together.

![EventLoop.dev Screenshot](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-18-blue?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)

## 🎯 Features

### Core Visualization Components

- **Call Stack Panel**: Visualizes function execution order with real-time animations
- **Web APIs Panel**: Shows async operations (setTimeout, Promises) with countdown timers
- **Callback Queue**: Displays macro-tasks waiting to execute (FIFO order)
- **Microtask Queue**: Shows Promise callbacks with high priority indication
- **Event Loop Indicator**: Animated display of event loop phases and iterations
- **Console Output**: Real-time console.log output with timestamps

### Interactive Controls

- **Run**: Execute JavaScript code with automatic visualization
- **Pause/Resume**: Control execution flow
- **Reset**: Clear all visualizations and start fresh
- **Speed Control**: Adjust execution speed (0.5x to 3x)
- **Examples Library**: 10 pre-built examples categorized by difficulty

### Code Editor

- Monaco Editor (VS Code's editor) integration
- Syntax highlighting for JavaScript
- ES6+ support (arrow functions, Promises, async/await)
- Real-time code editing

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- Yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd event-loop-visualizer
```

2. Install dependencies:
```bash
yarn install
```

3. Run the development server:
```bash
yarn dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📚 How It Works

### Execution Engine

The visualizer uses a custom JavaScript execution engine built with:

- **Acorn**: JavaScript AST (Abstract Syntax Tree) parser
- **Custom Interpreter**: Executes code step-by-step with state tracking
- **Event Loop Simulation**: Mimics browser's event loop behavior
- **Zustand**: State management for visualization updates

### Supported JavaScript Features

✅ **Synchronous Code**
- console.log, console.error, console.warn
- Variable declarations (const, let, var)
- Function declarations and calls

✅ **Asynchronous Code**
- setTimeout with custom delays
- setInterval (basic support)
- Promise.resolve().then()
- Promise chains
- async/await (basic support)

### Architecture

```
/app
├── app/
│   ├── page.js              # Main visualizer UI
│   └── layout.js            # Root layout
├── components/
│   ├── visualizer/
│   │   ├── CodeEditor.jsx   # Monaco editor wrapper
│   │   ├── CallStack.jsx    # Call stack visualization
│   │   ├── WebAPIs.jsx      # Web APIs panel
│   │   ├── CallbackQueue.jsx
│   │   ├── MicrotaskQueue.jsx
│   │   ├── EventLoopIndicator.jsx
│   │   └── ConsoleOutput.jsx
│   ├── controls/
│   │   └── ExecutionControls.jsx
│   └── examples/
│       └── ExamplesDialog.jsx
└── lib/
    ├── interpreter/
    │   └── executor.js      # Execution engine
    ├── store.js             # Zustand state management
    └── examples.js          # Pre-built code examples
```

## 🎨 Tech Stack

### Frontend
- **Next.js 14**: React framework with App Router
- **React 18**: UI library with concurrent features
- **TypeScript**: Type safety
- **Tailwind CSS**: Utility-first styling
- **Shadcn UI**: Beautiful component library
- **Framer Motion**: Smooth animations

### Code Execution
- **Acorn**: JavaScript parser
- **Monaco Editor**: VS Code's editor
- **Zustand**: Lightweight state management

## 📖 Usage Examples

### Basic setTimeout
```javascript
console.log('Start');

setTimeout(() => {
  console.log('Timeout');
}, 1000);

console.log('End');
```
**Expected Output**: Start → End → Timeout

### Promise vs setTimeout
```javascript
console.log('Start');

setTimeout(() => {
  console.log('Timeout');
}, 0);

Promise.resolve().then(() => {
  console.log('Promise');
});

console.log('End');
```
**Expected Output**: Start → End → Promise → Timeout
(Microtasks execute before macrotasks!)

## 🎓 Educational Value

This visualizer helps developers understand:

1. **Call Stack**: How JavaScript executes functions synchronously
2. **Web APIs**: How browsers handle async operations
3. **Event Loop**: How JavaScript processes async code
4. **Task Queues**: Difference between macrotasks and microtasks
5. **Execution Order**: Why certain code runs before/after others

## 🔧 Development

### Adding New Examples

Edit `/lib/examples.js`:

```javascript
{
  id: 'unique-id',
  title: 'Example Title',
  category: 'Basic', // or 'Intermediate', 'Advanced'
  description: 'Brief description',
  code: `your JavaScript code here`
}
```

### Extending the Execution Engine

The execution engine (`/lib/interpreter/executor.js`) can be extended to support:
- async/await syntax
- fetch API
- Event listeners
- setImmediate (Node.js)
- More Promise methods (Promise.all, Promise.race)

## 🐛 Known Limitations

- Complex JavaScript features not yet supported (classes, modules, etc.)
- Error handling is basic
- Step backward functionality planned but not implemented
- Limited to ~1000 lines of code

## 🎯 Roadmap

### Phase 1: MVP ✅
- [x] Basic code editor
- [x] Call stack visualization
- [x] setTimeout support
- [x] Promise support
- [x] Microtask queue
- [x] Console output
- [x] Examples library

### Phase 2: Advanced Features
- [ ] Step-by-step execution (forward/backward)
- [ ] Breakpoints
- [ ] Variable inspector
- [ ] Fetch API visualization
- [ ] Event listeners
- [ ] Async/await full support

### Phase 3: Educational
- [ ] Interactive tutorials
- [ ] Quiz mode
- [ ] Challenge mode
- [ ] Video export
- [ ] Code sharing with URLs

## 📝 License

MIT License - feel free to use this project for learning and teaching!

## 🙏 Acknowledgments

- Inspired by [Loupe](http://latentflip.com/loupe/) by Philip Roberts
- Built with [Shadcn UI](https://ui.shadcn.com/)
- Powered by [Next.js](https://nextjs.org/)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Contact

For questions or feedback, please open an issue on GitHub.

---

**Happy Learning! 🚀**

Made with ❤️ for JavaScript developers learning async programming.
