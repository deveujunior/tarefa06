import React from 'react';

const Skeleton = () => (
  <div className="bg-white dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-lg shadow-md p-2 flex flex-col">
    <div className="w-full aspect-square rounded-md bg-gray-300 dark:bg-zinc-700 animate-pulse"></div>
    <div className="p-2 flex flex-col flex-grow">
      <div className="h-4 w-4/5 rounded bg-gray-300 dark:bg-zinc-700 animate-pulse"></div>
      <div className="h-6 w-3/5 mt-1 rounded bg-gray-300 dark:bg-zinc-700 animate-pulse"></div>
      <div className="h-4 w-2/5 mt-1 rounded bg-gray-300 dark:bg-zinc-700 animate-pulse"></div>
      <div className="h-4 w-1/4 mt-2 rounded bg-gray-300 dark:bg-zinc-700 animate-pulse"></div>
    </div>
    <div className="h-10 rounded-lg w-full bg-gray-300 dark:bg-zinc-700 animate-pulse"></div>
  </div>
);
export default Skeleton;