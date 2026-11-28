function Loader({ message = 'Loading...' }) {
  return (
    <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--color-text-muted)' }}>
      {message}
    </div>
  );
}

export default Loader;
