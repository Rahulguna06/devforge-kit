import { ToolboxError } from '../core/errors.js';
import { assertString } from '../core/validate.js';

/** @param {string} ip */
export function ipv4ToInt(ip) {
  const parts = assertString(ip, 'ip').trim().split('.');
  if (parts.length !== 4 || !parts.every((p) => /^\d{1,3}$/.test(p))) {
    throw new ToolboxError('INVALID_IPV4', `Invalid IPv4 address: "${ip}"`);
  }
  const nums = parts.map(Number);
  if (nums.some((n) => n < 0 || n > 255)) {
    throw new ToolboxError('INVALID_IPV4', `IPv4 octet out of range: "${ip}"`);
  }
  return (((nums[0] << 24) >>> 0) + (nums[1] << 16) + (nums[2] << 8) + nums[3]) >>> 0;
}

/** @param {number} value */
export function intToIpv4(value) {
  const n = value >>> 0;
  return [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].join('.');
}

/** @param {string} cidr */
export function parseCidr(cidr) {
  const raw = assertString(cidr, 'cidr').trim();
  const [ipPart, prefixPart] = raw.split('/');
  if (!ipPart || prefixPart === undefined || !/^\d{1,2}$/.test(prefixPart)) {
    throw new ToolboxError('INVALID_CIDR', `Invalid CIDR notation: "${cidr}"`);
  }
  const prefix = Number(prefixPart);
  if (prefix < 0 || prefix > 32) {
    throw new ToolboxError('INVALID_CIDR', `CIDR prefix must be 0..32: "${cidr}"`);
  }
  const ipInt = ipv4ToInt(ipPart);
  const mask = prefix === 0 ? 0 : (0xffffffff << (32 - prefix)) >>> 0;
  const network = (ipInt & mask) >>> 0;
  const broadcast = (network | (~mask >>> 0)) >>> 0;
  const totalHosts = 2 ** (32 - prefix);
  const usableHosts = prefix === 32 ? 1 : prefix === 31 ? 2 : Math.max(0, totalHosts - 2);
  const firstUsable = prefix >= 31 ? network : (network + 1) >>> 0;
  const lastUsable = prefix >= 31 ? broadcast : (broadcast - 1) >>> 0;
  return {
    cidr: `${intToIpv4(network)}/${prefix}`,
    network: intToIpv4(network),
    broadcast: intToIpv4(broadcast),
    netmask: intToIpv4(mask),
    prefix,
    totalAddresses: totalHosts,
    usableHosts,
    firstUsable: intToIpv4(firstUsable),
    lastUsable: intToIpv4(lastUsable),
  };
}

/**
 * Checks whether an IPv4 address lies inside a CIDR subnet.
 * @param {string} ip
 * @param {string} cidr
 */
export function ipInCidr(ip, cidr) {
  const info = parseCidr(cidr);
  const target = ipv4ToInt(ip);
  return target >= ipv4ToInt(info.network) && target <= ipv4ToInt(info.broadcast);
}
