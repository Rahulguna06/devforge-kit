import test from 'node:test';
import assert from 'node:assert/strict';
import { parseCidr, ipInCidr, ipv4ToInt, intToIpv4 } from '../src/tools/cidr.js';

test('IPv4 integer conversion and CIDR math are accurate', () => {
  assert.equal(intToIpv4(ipv4ToInt('192.168.1.42')), '192.168.1.42');
  const subnet = parseCidr('192.168.1.42/24');
  assert.equal(subnet.network, '192.168.1.0');
  assert.equal(subnet.broadcast, '192.168.1.255');
  assert.equal(subnet.netmask, '255.255.255.0');
  assert.equal(subnet.usableHosts, 254);
  assert.equal(ipInCidr('192.168.1.200', '192.168.1.0/24'), true);
  assert.equal(ipInCidr('192.168.2.1', '192.168.1.0/24'), false);
  assert.equal(parseCidr('10.0.0.1/32').usableHosts, 1);
  assert.throws(() => parseCidr('999.0.0.1/24'), (err) => err.code === 'INVALID_IPV4');
});
