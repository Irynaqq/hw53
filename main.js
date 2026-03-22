console.log('#53. JavaScript homework example file');

const isDebugMode = () => {
  const env = process.env.NODE_ENV;
  const isDebug = env === 'development';

  console.log('NODE_ENV:', env);
  console.log('isDebugMode:', isDebug);

  return isDebug;
};

function encodeToBase64(...args) {
  try {
    const combined = args.join(':');
    const encoded = Buffer.from(combined).toString('base64');

    console.log('Base64 encoded:', encoded);

    return encoded;
  } catch (error) {
    console.error('Encoding to Base64 failed:', error);
    throw error;
  }
}

function encodeToHex(...args) {
  try {
    const combined = args.join(':');
    const encoded = Buffer.from(combined).toString('hex');

    console.log('Hex encoded:', encoded);

    return encoded;
  } catch (error) {
    console.error('Encoding to Hex failed:', error);
    throw error;
  }
}

function decodeFromBase64(base64String) {
  try {
    const decoded = Buffer.from(base64String, 'base64').toString('utf-8');

    console.log('Base64 decoded:', decoded);

    return decoded;
  } catch (error) {
    console.error('Decoding from Base64 failed:', error);
    throw error;
  }
}

function decodeFromHex(hexString) {
  try {
    const decoded = Buffer.from(hexString, 'hex').toString('utf-8');

    console.log('Hex decoded:', decoded);

    return decoded;
  } catch (error) {
    console.error('Decoding from Hex failed:', error);
    throw error;
  }
}

function safeDecodeFromBase64(base64String) {
  try {
    const base64Regex = /^[A-Za-z0-9+/=]+$/;

    if (!base64Regex.test(base64String)) {
      throw new Error('Invalid base64 string');
    }

    const decoded = Buffer.from(base64String, 'base64').toString('utf-8');

    console.log('Safe Base64 decoded:', decoded);

    return decoded;
  } catch (error) {
    console.error(error.message);
    throw error;
  }
}

function safeDecodeFromHex(hexString) {
  try {
    const hexRegex = /^[0-9a-fA-F]+$/;

    if (!hexRegex.test(hexString)) {
      throw new Error('Invalid hex string');
    }

    const decoded = Buffer.from(hexString, 'hex').toString('utf-8');

    console.log('Safe Hex decoded:', decoded);

    return decoded;
  } catch (error) {
    console.error(error.message);
    throw error;
  }
}

export {
  isDebugMode,
  encodeToBase64,
  encodeToHex,
  decodeFromBase64,
  decodeFromHex,
  safeDecodeFromBase64,
  safeDecodeFromHex,
};

// ===== TEST =====

// debug
isDebugMode();

// encode
const base64Encoded = encodeToBase64('ira@email.com', '123', 'test');
console.log('Base64 Encoded:', base64Encoded);

const hexEncoded = encodeToHex('ira@email.com', '123', 'test');
console.log('Hex Encoded:', hexEncoded);

// decode
const base64Decoded = decodeFromBase64(base64Encoded);
console.log('Base64 Decoded:', base64Decoded);

const hexDecoded = decodeFromHex(hexEncoded);
console.log('Hex Decoded:', hexDecoded);

// safe decode (валид)
safeDecodeFromBase64(base64Encoded);
safeDecodeFromHex(hexEncoded);

// safe decode (ошибка)
try {
  safeDecodeFromBase64('@@@');
} catch { }

try {
  safeDecodeFromHex('zzz');
} catch { }