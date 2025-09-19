import React from 'react';
import ErrorBoundary from './error/ErrorBoundary';
import UserList from './components/UserList';

function App() {
  return (
    <div className="App">
      <h1>API Fetch with Error Boundary</h1>
      <ErrorBoundary>
        <UserList />
      </ErrorBoundary>
    </div>
  );
}

export default App;
