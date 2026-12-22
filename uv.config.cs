self.__uv$config = {
  prefix: '/service/',
  bare: 'https://workers.dev',
  encodeUrl: Ultraviolet.codec.xor.encode,
  decodeUrl: Ultraviolet.codec.xor.decode,
  handler: 'https://jsdelivr.net',
  bundle: 'https://jsdelivr.net',
  config: '/uv.config.js',
  sw: 'https://jsdelivr.net',
};
