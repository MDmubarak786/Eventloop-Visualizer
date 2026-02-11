export const codeExamples = [
  {
    id: 'basic-timeout',
    title: 'Basic setTimeout',
    category: 'Basic',
    description: 'Simple setTimeout demonstration',
    code: `console.log('Start');

setTimeout(() => {
  console.log('Timeout');
}, 1000);

console.log('End');`
  },
  {
    id: 'multiple-timeouts',
    title: 'Multiple Timeouts',
    category: 'Basic',
    description: 'Multiple setTimeout with different delays',
    code: `console.log('Start');

setTimeout(() => {
  console.log('Timeout 1');
}, 2000);

setTimeout(() => {
  console.log('Timeout 2');
}, 1000);

setTimeout(() => {
  console.log('Timeout 3');
}, 500);

console.log('End');`
  },
  {
    id: 'promise-basic',
    title: 'Basic Promise',
    category: 'Intermediate',
    description: 'Promise with then callback',
    code: `console.log('Start');

Promise.resolve().then(() => {
  console.log('Promise 1');
});

console.log('End');`
  },
  {
    id: 'promise-vs-timeout',
    title: 'Promise vs setTimeout',
    category: 'Intermediate',
    description: 'Comparing microtasks and macrotasks',
    code: `console.log('Start');

setTimeout(() => {
  console.log('Timeout');
}, 0);

Promise.resolve().then(() => {
  console.log('Promise');
});

console.log('End');`
  },
  {
    id: 'multiple-promises',
    title: 'Multiple Promises',
    category: 'Intermediate',
    description: 'Multiple promise callbacks',
    code: `console.log('Start');

Promise.resolve().then(() => {
  console.log('Promise 1');
});

Promise.resolve().then(() => {
  console.log('Promise 2');
});

Promise.resolve().then(() => {
  console.log('Promise 3');
});

console.log('End');`
  },
  {
    id: 'nested-timeout',
    title: 'Nested setTimeout',
    category: 'Advanced',
    description: 'setTimeout inside setTimeout',
    code: `console.log('Start');

setTimeout(() => {
  console.log('Outer timeout');
  
  setTimeout(() => {
    console.log('Inner timeout');
  }, 500);
}, 1000);

console.log('End');`
  },
  {
    id: 'promise-chain',
    title: 'Promise Chain',
    category: 'Advanced',
    description: 'Chained promise callbacks',
    code: `console.log('Start');

Promise.resolve()
  .then(() => {
    console.log('Promise 1');
  })
  .then(() => {
    console.log('Promise 2');
  });

console.log('End');`
  },
  {
    id: 'complex-mix',
    title: 'Complex Mix',
    category: 'Advanced',
    description: 'Mix of promises and timeouts',
    code: `console.log('Start');

setTimeout(() => {
  console.log('Timeout 1');
  
  Promise.resolve().then(() => {
    console.log('Promise inside timeout');
  });
}, 1000);

Promise.resolve().then(() => {
  console.log('Promise 1');
  
  setTimeout(() => {
    console.log('Timeout inside promise');
  }, 500);
});

setTimeout(() => {
  console.log('Timeout 2');
}, 500);

console.log('End');`
  },
  {
    id: 'zero-timeout',
    title: 'Zero Timeout',
    category: 'Basic',
    description: 'setTimeout with 0ms delay',
    code: `console.log('1: Start');

setTimeout(() => {
  console.log('4: Timeout (0ms)');
}, 0);

console.log('2: Middle');

Promise.resolve().then(() => {
  console.log('3: Promise');
});

console.log('End');`
  },
  {
    id: 'event-loop-demo',
    title: 'Event Loop Demo',
    category: 'Advanced',
    description: 'Complete event loop demonstration',
    code: `console.log('1: Sync start');

setTimeout(() => {
  console.log('6: Macro task');
}, 0);

Promise.resolve().then(() => {
  console.log('4: Micro task 1');
}).then(() => {
  console.log('5: Micro task 2');
});

setTimeout(() => {
  console.log('7: Another macro');
}, 0);

console.log('2: Sync middle');

Promise.resolve().then(() => {
  console.log('3: Another micro');
});

console.log('End: Sync end');`
  }
];