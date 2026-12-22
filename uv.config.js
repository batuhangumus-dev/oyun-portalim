const cdn = 'https://' + 'cdn.jsdelivr.net/npm/@titaniumnetwork-dev/ultraviolet@2.0.0/dist/';
const bareUrl = 'https://' + 'bare-motor.batuhan-gumus.workers.dev/';

self.__uv$config = {
  prefix: '/service/',
  bare: bareUrl,
  encodeUrl: Ultraviolet.codec.xor.encode,
  decodeUrl: Ultraviolet.codec.xor.decode,
  handler: cdn + 'uv.handler.js',
  bundle: cdn + 'uv.bundle.js',
  config: '/uv.config.js',
  sw: cdn + 'uv.sw.js',
};
