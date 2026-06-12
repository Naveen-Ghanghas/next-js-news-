import type { NextPageContext } from 'next';

type ErrorProps = {
  statusCode?: number;
};

function Error({ statusCode }: ErrorProps) {
  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        fontFamily: 'Manrope, Segoe UI, sans-serif',
        padding: '24px'
      }}
    >
      <section style={{ textAlign: 'center' }}>
        <h1 style={{ fontSize: '42px', marginBottom: '10px' }}>{statusCode ?? 500}</h1>
        <p style={{ opacity: 0.75 }}>Something went wrong while rendering this page.</p>
      </section>
    </main>
  );
}

Error.getInitialProps = ({ res, err }: NextPageContext) => {
  const statusCode = res?.statusCode ?? err?.statusCode ?? 500;
  return { statusCode };
};

export default Error;
