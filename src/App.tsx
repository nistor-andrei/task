import React from 'react'
import BookList from './components/BookList'
import './App.css'

const App: React.FC = () => {
  return (
    <div className="app">
      <header className="app-header">
        <h1>My Book Collection</h1>
      </header>
      <main className="app-main">
        <BookList />
      </main>
    </div>
  )
}

export default App

