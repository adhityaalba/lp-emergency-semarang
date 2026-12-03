import { Socket } from 'node:net';

class IPv4Socket extends Socket {
  connect(port, host) {
    return super.connect({ port, host, family: 4, autoSelectFamily: false });
  }
}

export function databaseOptions(connectionString, options = {}) {
  const url = new URL(connectionString);
  // pg 8 treats require as verify-full; make that guarantee explicit for future versions.
  if (url.searchParams.get('sslmode') === 'require') {
    url.searchParams.set('sslmode', 'verify-full');
  }
  return {
    connectionString: url.toString(),
    enableChannelBinding: true,
    stream: () => new IPv4Socket(),
    ...options,
  };
}
