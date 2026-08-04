import React from 'react';

export default class ErrorBoundary extends React.Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error('ELEONORA render error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-boundary">
          <h1>რაღაც არასწორად წავიდა</h1>
          <p>გვერდის ჩატვირთვისას მოხდა შეცდომა. სცადეთ განახლება.</p>
          <button onClick={() => window.location.reload()}>განახლება</button>
          <style>{`
            .error-boundary { min-height: 60vh; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 1rem; text-align: center; padding: 2rem; font-family: sans-serif; }
            .error-boundary button { border: 1px solid #14100f; background: none; padding: 0.75em 1.5em; cursor: pointer; }
          `}</style>
        </div>
      );
    }
    return this.props.children;
  }
}
