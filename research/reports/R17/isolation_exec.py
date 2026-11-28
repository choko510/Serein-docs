"""Fail closed inside EACH runtime network namespace, then exec as non-root."""
import os, socket, sys
uid=int(sys.argv[1]); host_ns=sys.argv[2]; command=sys.argv[3:]
status={line.split(':',1)[0]:line.split(':',1)[1].strip() for line in open('/proc/self/status') if ':' in line}
checks={
    'nonroot_expected_uid':os.geteuid()==uid!=0 and os.getuid()==uid,
    'different_network_namespace':os.readlink('/proc/self/ns/net')!=host_ns,
    'loopback_only_kernel':{name for _,name in socket.if_nameindex()}=={'lo'},
    'no_ipv4_route':len(open('/proc/net/route').read().splitlines())==1,
    'no_effective_capabilities':int(status['CapEff'],16)==0,
    'no_new_privileges':status['NoNewPrivs']=='1',
}
print('R17 network isolation:', checks, file=sys.stderr, flush=True)
if not all(checks.values()) or not command:
    raise SystemExit(92)
os.execv(command[0],command)
