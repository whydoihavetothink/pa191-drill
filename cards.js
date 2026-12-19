// PA191 study cards. One card = one protocol / algorithm / idea from the lecture slides.
// C(topic, term, fullName, problem, howItWorks, whenAndWhy, remember, options)
//   problem      – the situation where you would reach for this thing (must not name the term)
//   options.x    – true: concept card, shown as a flashcard only (not used in "Which solution?")
//   options.avoid – terms that are too close to be fair wrong options
window.TOPICS = [
  ["ipv6", "IPv6, IPsec, QoS, mobility", "Lecture 2"],
  ["auto", "Autoconfiguration", "Lecture 3"],
  ["route", "Routing, BGP, MPLS", "Lecture 4"],
  ["soft", "Routers, SDN, NFV", "Lecture 5"],
  ["tcp", "TCP congestion control", "Lecture 6 + HW4"],
  ["http", "HTTP/2, QUIC, HTTP/3", "Lecture 7"],
  ["p2p", "P2P systems", "Lecture 8 + HW5"],
  ["look", "P2P lookup and routing", "Lecture 9"],
  ["dc", "IoT, edge, CDN, data centers", "Lecture 10"],
  ["manet", "Ad-hoc networks, MANET", "Lecture 11 + HW6"],
  ["mm", "Multimedia and gaming", "Lecture 12"]
];
window.CARDS = [];
function C(t, n, f, q, a, w, r, o) {
  window.CARDS.push(Object.assign({ t: t, n: n, f: f, q: q, a: a, w: w, r: r }, o || {}));
}

/* ───────────── Lecture 2: IPv6 ───────────── */
C("ipv6", "IPv6", "Internet Protocol version 6",
  "In the 1990s the Internet was running out of IPv4 addresses. IPv4 also had no built-in security, no autoconfiguration and no mobility support.",
  "A new version of IP. Addresses have 128 bits instead of 32. The basic header is simple and always 40 bytes. Everything optional moved to extension headers. It also brought flow labels for real-time traffic, IPsec, autoconfiguration and mobility.",
  "It was invented because of IPv4 address exhaustion. CIDR and NAT made the problem less urgent, so the move is slow. Today most networks run both versions side by side (dual stack). Data centers and mobile operators use IPv6 heavily.",
  "IPv6 is not more secure than IPv4. IPsec works for both. Many IPv6 ideas were later added to IPv4 too.", { x: true });
C("ipv6", "Extension headers", "IPv6 extension headers",
  "The basic IPv6 header is fixed and tiny. Some packets still need extras such as fragmentation info, routing options or security data.",
  "Optional headers are chained after the basic header. Examples: Hop-by-Hop Options, Routing, Fragment, Authentication Header, ESP.",
  "This keeps the basic header short and fast to process for routers. Only packets that need something extra carry the extra header.",
  "IPv6 basic header has no checksum, no options and no fragmentation fields. Those live in extension headers (the checksum is gone completely).");
C("ipv6", "Anycast", "Anycast address",
  "The same service runs on many servers around the world. A client should reach the closest one, using one single address.",
  "One address is shared by a group of machines. The network delivers the packet to just one of them, the nearest. Compare: unicast = one receiver, multicast = all members of a group.",
  "Used by CDNs and DNS so users land on a nearby server, and in Mobile IPv6 to find a home agent.",
  "IPv6 has no broadcast. It uses multicast instead (FF02::1 = all nodes on the link).");
C("ipv6", "Path MTU Discovery", "",
  "In IPv6 routers are not allowed to split packets that are too big. The sender must somehow learn the largest packet size that fits the whole path.",
  "The sender starts with the size of its own link. If a router on the way cannot forward the packet, it drops it and sends back an ICMPv6 'Packet Too Big' message with the size that fits. The sender tries again with the smaller size.",
  "Needed because only end hosts may fragment in IPv6. It takes work away from routers.",
  "Routers never fragment in IPv6. They drop and report.");
C("ipv6", "IPsec", "IP Security",
  "You want to protect communication at the IP layer, so that any application is secured without changing it.",
  "A framework, not one protocol. It has AH for authentication, ESP for encryption, security associations that describe each secured connection, and key management (IKE).",
  "Used for VPNs and secure host-to-host traffic. Optional in IPv4, recommended in IPv6.",
  "IPsec = AH + ESP + security associations + key exchange.", { avoid: ["AH", "ESP"] });
C("ipv6", "AH", "Authentication Header",
  "You must be sure a packet really comes from the right sender and nobody changed it on the way. Hiding the content is not needed.",
  "The sender computes a check value (ICV) over the packet with a shared key and puts it into an extra header. The receiver does the same calculation and compares.",
  "Use it when authentication and integrity are enough. It needs less computing than ESP and it also covers the outer IP header.",
  "AH = authentication and integrity only. No encryption, no privacy.");
C("ipv6", "ESP", "Encapsulating Security Payload",
  "Nobody on the path should be able to read the content of your packets.",
  "It encrypts the payload. It adds an ESP header in front, a trailer behind, and optionally its own authentication data.",
  "Use it when you need privacy. It can authenticate too, but unlike AH it does not protect the outer IP header.",
  "ESP = encryption (privacy). AH = authentication only.");
C("ipv6", "Security Association", "SA",
  "Two devices using IPsec need a shared record that says: which key, which algorithm and which settings do we use for this connection?",
  "A set of security information for one secured connection: a key, the algorithm and extra parameters. It is identified by a number (SPI), the destination address and the protocol (AH or ESP).",
  "Every IPsec connection needs one before any protected packet is sent.",
  "An SA works in one direction only. Two-way traffic with both AH and ESP needs 4 of them.");
C("ipv6", "IKEv2", "Internet Key Exchange version 2",
  "Two IPsec peers must agree on keys and algorithms automatically, over a network that is not safe.",
  "Phase 1: the peers authenticate each other and build one secure channel. Phase 2: inside that channel they create the pair of IPsec SAs for the real data.",
  "Used so nobody has to configure keys by hand. It replaced the older and more complicated ISAKMP/IKEv1.",
  "IKE sets up the security associations. It does not carry your data.");
C("ipv6", "Transport mode vs tunnel mode", "IPsec modes",
  "Sometimes you only want to protect the data between two hosts. Other times you want to hide the whole original packet, for example between two VPN gateways.",
  "Transport mode: the IPsec header goes between the IP header and the TCP/UDP data, so only the payload is protected. Tunnel mode: the whole original IP packet is protected and wrapped inside a new IP packet.",
  "Transport mode for host-to-host. Tunnel mode for VPNs between networks.",
  "Tunnel = packet inside a packet.", { x: true });
C("ipv6", "IntServ", "Integrated Services (with RSVP)",
  "A video call needs a guaranteed amount of bandwidth and a limit on delay for its whole path. Plain IP is best effort and treats all packets the same.",
  "The application tells the network what it needs. The network checks if it has the resources (admission control). If yes, every router on the path reserves them for this flow using a reservation protocol such as RSVP.",
  "Gives real per-flow guarantees. The big problem: every router must remember every flow, so it does not scale to the Internet.",
  "IntServ = reserve per flow. Needs state in every router.");
C("ipv6", "DiffServ", "Differentiated Services",
  "You want important traffic to be treated better when the network is busy, but routers must not keep any information about single flows.",
  "Packets get a class tag (DSCP) when they enter the network. The tag sits in the Type of Service field (IPv4) or Traffic Class field (IPv6). Routers inside only read the tag and treat the packet by its class.",
  "Simple and scalable: no reservation, no per-flow state, no setup delay. It gives priorities, not exact guarantees.",
  "DiffServ = mark at the edge, prioritise by class inside.");
C("ipv6", "Flow Label", "IPv6 Flow Label field",
  "A router wants to quickly recognise all packets that belong to one flow. Reading ports from the transport header is slow, and with encryption or fragmentation the ports may not even be visible.",
  "A 20-bit field in the IPv6 header. Source address + destination address + flow label identify a flow. The router handles the first packet fully and reuses the result for the rest.",
  "Makes flow classification fast, because only fixed fields in the main header are read. Useful for real-time traffic.",
  "IPv6 uses 3 values (src, dst, label) instead of the classic 5-tuple (addresses, ports, protocol).");
C("ipv6", "Mobile IPv6", "Home agent and care-of address",
  "A device moves into a different network. It should stay reachable under its old IP address, so running calls or VPNs do not break.",
  "The device keeps a permanent home address. In the foreign network it also gets a temporary care-of address. A router at home, the home agent, receives packets for the home address and tunnels them to the care-of address. The pairing of the two addresses is called a binding.",
  "Matters for applications that break when the IP changes, like VoIP and VPN. Today mobility is mostly solved higher up (in the application or in QUIC).",
  "Home address = who I am. Care-of address = where I am now.");
C("ipv6", "Return Routability Procedure", "Route optimization in Mobile IPv6",
  "With Mobile IPv6 every packet takes a detour through the home agent. The mobile device wants to talk to the other side directly, but the other side must be sure it is not being tricked by an attacker.",
  "The mobile node sends two test messages: one through the home agent and one directly. The other side answers both. Only a node that really receives traffic at both the home address and the care-of address can combine the two answers into a key. That key protects the binding update.",
  "Used before switching to the direct path (route optimization). It works without any shared secret or global certificate system.",
  "It proves: 'I am reachable at both of my addresses.'");
C("ipv6", "Dual stack", "",
  "During the move to IPv6 a host must be able to talk to old IPv4 machines and new IPv6 machines.",
  "The device runs both protocol stacks at the same time and uses whichever the other side supports.",
  "The easiest and most flexible way to transition, and the most common one today. Costs: two stacks to run, and applications, DNS and routing must handle both.",
  "Dual stack = speak both languages.");
C("ipv6", "Tunneling", "6to4, Teredo, ISATAP",
  "Two IPv6 networks want to talk to each other, but the only thing between them is an IPv4 network.",
  "The IPv6 packet is put inside an IPv4 packet, carried across, and unpacked on the other side.",
  "Lets you move to IPv6 in any order, island by island. Costs: extra load on routers, the tunnel ends are single points of failure, MTU and fragmentation trouble, harder debugging.",
  "Tunneling = IPv6 carried inside IPv4.");
C("ipv6", "NAT-PT", "Protocol translator",
  "A machine that only speaks IPv6 must talk to a machine that only speaks IPv4.",
  "A device in the middle translates IPv6 packets into IPv4 packets and back.",
  "Last resort and temporary only. It breaks end-to-end security, the translator is a single point of failure, and applications that carry IP addresses inside their data stop working.",
  "Translate only when dual stack and tunneling are impossible.");

/* ───────────── Lecture 3: Autoconfiguration ───────────── */
C("auto", "Zero-configuration networking", "",
  "A laptop joins a Wi-Fi it has never seen. The user expects the Internet and nearby printers to just work, without typing any settings.",
  "Not one protocol but a set of them. Each automates one piece: getting an address (DHCP or SLAAC), the default gateway, DNS servers, finding neighbours (ARP / Neighbor Discovery) and finding services (mDNS, DNS-SD).",
  "Needed because ordinary users cannot configure networks by hand every time.",
  "The hard part: a host must ask for configuration before it has any configuration. That is why broadcast and multicast are used.", { x: true });
C("auto", "DHCP", "Dynamic Host Configuration Protocol",
  "A new IPv4 host has no address at all. It needs an IP address, mask, default gateway and DNS servers, automatically.",
  "A server hands out the configuration in four steps, DORA. Discover: the client broadcasts 'I need config'. Offer: servers propose an address. Request: the client broadcasts which offer it takes, so other servers know they lost. Ack: the server confirms.",
  "The standard in IPv4 for home and company networks. It gives out much more than an address (gateway, DNS, other servers). There is also DHCPv6.",
  "DORA = Discover, Offer, Request, Ack. Runs over UDP.", { avoid: ["DHCP lease", "DHCP relay agent"] });
C("auto", "DHCP lease", "",
  "Clients disappear without telling the server. If given-out addresses stayed taken forever, the server would run out.",
  "An address is only lent for a limited time. The client tries to renew at half of that time. If it does not renew, the address goes back to the pool.",
  "Lets addresses be reused and lets configuration changes spread over time. Short leases suit public Wi-Fi, longer ones (about a day) suit homes and offices.",
  "A lease is a loan with an expiry date.");
C("auto", "DHCP relay agent", "",
  "The configuration server sits in another subnet. The client's broadcast request cannot pass the router.",
  "A helper, usually on the router, catches the broadcast and forwards it as a normal unicast packet to the server. It also tells the server which subnet the client is in.",
  "Lets a company run one central server for many subnets.",
  "Routers do not forward broadcasts. The relay does it for them.");
C("auto", "NDP", "Neighbor Discovery Protocol",
  "IPv6 has no ARP and no broadcast. Hosts still need to find the MAC address of a neighbour, find routers and learn the network prefix.",
  "A part of ICMPv6 with five messages: Router Solicitation and Router Advertisement, Neighbor Solicitation and Neighbor Advertisement, and Redirect.",
  "It replaces ARP and does more: address resolution, duplicate address detection, checking that neighbours are still reachable, router discovery and autoconfiguration.",
  "NDP = ARP for IPv6, plus router discovery and autoconfiguration.", { avoid: ["Neighbor Solicitation / Advertisement"] });
C("auto", "Neighbor Solicitation / Advertisement", "Address resolution in IPv6",
  "An IPv6 host knows the IP address of a neighbour on the same link and needs its MAC address, without disturbing every host on the network.",
  "The host sends a Neighbor Solicitation to a special multicast group built from the last 24 bits of the wanted address. Usually only the wanted host is in that group. It answers with a Neighbor Advertisement containing its MAC address.",
  "Does the job of ARP, but with multicast instead of broadcast, so almost nobody else is bothered.",
  "NS asks 'who has this address?', NA answers.");
C("auto", "DAD", "Duplicate Address Detection",
  "A host has just made up its own IPv6 address. Before using it, it must check that nobody else on the link already has the same one.",
  "The host sends a Neighbor Solicitation asking for its own new address. If any node answers with a Neighbor Advertisement, the address is already taken.",
  "Always done during autoconfiguration, before the address is really used.",
  "DAD = 'Is anyone already using this address?' Silence means it is free.");
C("auto", "NUD", "Neighbor Unreachability Detection",
  "A host is talking to a neighbour and wants to notice quickly when that neighbour stops being reachable.",
  "For every neighbour it talks to, the host keeps a state (reachable, stale, delay, probe). Reachability is confirmed either by an upper layer like TCP ('data is flowing') or by actively probing with Neighbor Solicitations.",
  "Lets the host stop sending into a dead neighbour and pick another router.",
  "NUD = keep checking that the neighbour is alive.");
C("auto", "SLAAC", "Stateless Address Autoconfiguration",
  "An IPv6 device, maybe a tiny IoT sensor, should get a working global address with no configuration server at all.",
  "1) The host builds a link-local address (FE80…) from its MAC or a random ID. 2) It checks that it is unique (DAD). 3) It asks routers for information or waits for their periodic Router Advertisement. 4) It joins the announced network prefix with its own ID to make a global address.",
  "No server has to remember who got what, hence 'stateless'. It can be combined with DHCPv6, for example for DNS servers.",
  "SLAAC = prefix from the router + my own ID.");
C("auto", "Router Advertisement", "RA, with the M and O flags",
  "IPv6 hosts need to learn the network prefix and whether they should configure themselves or ask a DHCPv6 server.",
  "Routers send this message regularly to everyone, and also as an answer to a host's Router Solicitation. It carries the prefix, MTU and how long the router may be used as default gateway. Flag M says 'get your address from DHCPv6'. Flag O says 'get other settings (like DNS) from DHCPv6'.",
  "It is the heart of IPv6 autoconfiguration. Routers are the 'wise men' that tell new hosts what to do.",
  "M = managed address (DHCPv6). O = other config from DHCPv6.");
C("auto", "mDNS", "Multicast DNS",
  "A small home network has no DNS server and no administrator. You still want to reach a device by a name like printer.local.",
  "The DNS question is sent to a multicast group on the local link instead of to a DNS server. The device that owns the name answers by itself. Names end in .local.",
  "Works on small unmanaged networks with zero setup. It is local only: routers do not forward it, so devices in another subnet or VLAN are invisible.",
  "mDNS changes how the question is delivered, not what DNS is.");
C("auto", "DNS-SD", "DNS Service Discovery",
  "You want to 'find a printer' on the network. You do not know any device names, only the kind of service you need.",
  "Services are described with normal DNS records. PTR: which instances of this service type exist? SRV: on which host and port does the instance run? TXT: extra details. Then A/AAAA gives the IP address.",
  "This is what fills the 'nearby devices' list for printers, speakers and screens. It usually runs on top of mDNS.",
  "mDNS delivers the questions. DNS-SD defines how services are described. PTR → SRV + TXT → A/AAAA.");

/* ───────────── Lecture 4: Routing ───────────── */
C("route", "Distance vector", "Bellman-Ford based routing",
  "Routers in a small network should learn the best paths by only talking to their direct neighbours.",
  "Each router regularly sends its whole routing table to its neighbours. A router picks the neighbour that offers the shortest distance and adds one hop. Motto: 'I tell my neighbours everything I know about the network.'",
  "Simple, good for small networks (RIP). Weak points: slow to settle after a change, routing loops, the count-to-infinity problem, and one wrong router confuses the others.",
  "Distance vector = everything I know, only to my neighbours.");
C("route", "Link state", "Dijkstra based routing",
  "In a large network every router should know the whole map, so it can compute the best paths itself and react quickly to changes.",
  "Each router describes only its own links and floods that to all routers. Everyone ends up with the same full map and runs Dijkstra's algorithm on it. Motto: 'I tell everyone about my neighbours.'",
  "Faster to settle and more robust (a broken router only lies about its own links). Used in large networks: OSPF and IS-IS.",
  "Link state = only about my neighbours, to everyone.");
C("route", "Path vector", "",
  "Routing between whole organisations must avoid loops and must respect business rules about whose traffic may go through whom.",
  "Like distance vector, but a route carries the whole list of networks (autonomous systems) it passes through, not just a distance.",
  "Loops are easy to spot (my own number is already in the path) and policies are possible. This is how BGP works.",
  "Path vector = distance vector that remembers the whole path.");
C("route", "Autonomous system", "AS",
  "The Internet is too big for one routing protocol. Different organisations also want to manage their own networks in their own way.",
  "A group of networks and routers run by one organisation, with its own number (ASN). Inside it runs an interior protocol (IGP: RIP, OSPF, IS-IS) aimed at performance. Between them runs an exterior protocol (EGP: BGP) aimed at policies and scale.",
  "Splitting the Internet this way keeps routing tables smaller and management simpler.",
  "Inside an AS: IGP. Between ASes: BGP.", { x: true });
C("route", "RIP", "Routing Information Protocol",
  "A small, stable network needs a very simple routing protocol.",
  "The classic distance vector protocol. The metric is the number of hops. Routers send their tables every 30 seconds. 16 hops means 'unreachable', so paths can have at most 15 hops.",
  "Only for small networks. RIPv2 added subnet masks and authentication. RIPng added IPv6.",
  "RIP = hop count, max 15 hops, updates every 30 s.");
C("route", "EIGRP", "(Enhanced) Interior Gateway Routing Protocol",
  "Hop count is a poor way to choose a path: a slow link counts the same as a fast one. And 15 hops is not enough.",
  "Cisco's distance vector protocols. They use a combined metric built from bandwidth, delay, reliability and load. The enhanced version adds loop-free routing, reliable delivery and variable subnet masks.",
  "Used in Cisco networks that outgrew RIP. All routers must use the same metric weights, or they disagree about the best path.",
  "IGRP/EIGRP = distance vector with a smarter metric than hop count.");
C("route", "OSPF", "Open Shortest Path First",
  "A large company network needs fast, loop-free routing that takes link speed into account.",
  "The most used link state protocol. Each interface has a cost, by default based on bandwidth (lower is better). Routers flood link information, build the map and run Dijkstra. The network can be split into areas to reduce the number of messages.",
  "The standard interior protocol for larger networks. It can balance load over equal-cost paths (ECMP). It runs directly over IP.",
  "OSPF = link state, cost metric, areas.", { avoid: ["IS-IS"] });
C("route", "IS-IS", "Intermediate System to Intermediate System",
  "A very large provider backbone wants a link state protocol that is not tied to IP and scales to huge networks.",
  "Works like OSPF (link state database, Dijkstra, hello packets, two-level areas), but its messages travel directly in link-layer frames, not in IP packets.",
  "Because it does not depend on IP, supporting IPv6 was easy and it is harder to attack from far away. It is less chatty and scales further, so big ISPs like it. A router can declare itself overloaded.",
  "IS-IS = OSPF's sibling that runs on layer 2.", { avoid: ["OSPF"] });
C("route", "BGP", "Border Gateway Protocol",
  "Independent networks (autonomous systems) must tell each other which destinations they can reach, and each wants to apply its own business rules.",
  "The path vector protocol between autonomous systems. Neighbouring border routers open a TCP session and exchange advertisements: a network prefix plus attributes such as the list of ASes on the path. Each AS then applies its routing policy.",
  "It is the protocol that holds the Internet together. The choice of route is about policy and contracts, not only the shortest path.",
  "BGP = routing between ASes, runs over TCP, policy first.", { avoid: ["iBGP"] });
C("route", "iBGP", "Internal BGP",
  "Border routers learned routes to the outside world. The other routers inside the same AS need to learn them too.",
  "The same protocol used between routers inside one AS. All of them are connected to each other (full mesh). A route learned from an inside peer is not passed on to another inside peer.",
  "Spreads external routes inside the AS. Learned routes are then handed to the interior protocol.",
  "eBGP = between ASes. iBGP = inside one AS.");
C("route", "Traffic engineering", "TE",
  "Routing always picks the shortest path. That path gets overloaded while longer paths sit almost empty.",
  "Measure how much traffic flows where, get the topology, then compute link weights that spread the traffic better. The new weights are put into the network and OSPF/IS-IS spread them as usual.",
  "Done outside the network, usually once a day or once a week. It does not react to short bursts. Finding good weights is hard even in tiny networks.",
  "TE = send some traffic over paths that are not the shortest, to use the whole network.");
C("route", "ECMP", "Equal-Cost Multi-Path",
  "There are several paths to a destination that are exactly equally good. Using only one of them wastes the others.",
  "Traffic is split across all equal-cost paths. A hash of the flow (addresses and ports) picks the path, so all packets of one flow stay on the same path.",
  "Supported by OSPF and central in data centers, where the regular topology makes all paths equal. Weak points: hash collisions and a few huge flows can overload one link.",
  "ECMP balances flows, not bytes.");
C("route", "MPLS", "Multiprotocol Label Switching",
  "Looking up the longest matching IP prefix on every core router is slow. The operator also wants to decide which path traffic takes, and to build VPNs.",
  "When a packet enters the network, the edge router sorts it into a class (FEC) and sticks a short label on it. Core routers forward by the label only and swap it for the next one. They never look at the IP header. The last router removes the label. The path is a Label Switched Path (LSP), and it is one-way.",
  "Used in big provider networks for speed, traffic engineering, VPNs and quality of service.",
  "MPLS = forward by label, not by IP address. Label on at the entry, off at the exit.");
C("route", "LDP", "Label Distribution Protocol",
  "Before label switching can work, all routers on a path must agree which label means which destination.",
  "Neighbouring routers discover each other, open a session and advertise or withdraw label bindings. It relies on the normal routing protocol to know where things are.",
  "Fills the label tables of MPLS routers. Other options do the same job: RSVP-TE or an extension of BGP.",
  "No label tables, no MPLS.");
C("route", "GMPLS", "Generalized MPLS",
  "Optical and circuit networks switch time slots, wavelengths or whole fibers, not packets. You want the same kind of path control there as with labels.",
  "It extends the label idea to anything that can be switched: packets, time slots (TDM), wavelengths (lambda) and fibers.",
  "Used to control optical and circuit-switched networks where a dedicated path must be set up end to end.",
  "GMPLS = the MPLS idea for more than packets.");
C("route", "QoS-based routing", "",
  "A flow needs a path with enough free bandwidth and low delay. The shortest path may not have it.",
  "Routing that chooses paths using knowledge of free resources in the network and the needs of the flow. Problems: these values change fast, so updates are only sent after a big change. That makes the information a bit old. Hierarchy helps it scale.",
  "Used to meet user requirements, use the network better and degrade gently when it is busy. Flavours: source-based, hop-by-hop, hierarchical. Protocols: PNNI (ATM) and QOSPF.",
  "Normal routing asks 'what is shortest?'. QoS routing asks 'what is good enough for this flow?'.");
C("route", "NetFlow", "Traffic measurement (vs. SNMP)",
  "Before you can engineer traffic you must know who talks to whom and how much, not only the total load on each link.",
  "Routers at key points record information about each flow and send it to collectors, which put the picture together. SNMP is the simpler alternative: an application asks each router for its counters, which only gives total load.",
  "NetFlow when you need per-flow detail to decide which flows to move. SNMP when total load is enough.",
  "SNMP = how busy is the link. NetFlow = which flows make it busy.");

/* ───────────── Lecture 5: Routers and softwarization ───────────── */
C("soft", "Control plane vs data plane", "Routing vs forwarding",
  "A router has two very different jobs: deciding where things should go, and actually moving packets very fast.",
  "Control plane = routing: talk to other routers, learn the topology, compute best paths, fill the forwarding table. Data plane = forwarding: take each packet from an input port and send it out the right port using that table.",
  "Forwarding speed decides how fast the router is. Keeping the two apart is the idea behind SDN.",
  "Control plane thinks. Data plane moves packets.", { x: true });
C("soft", "Longest prefix match", "",
  "With CIDR, several entries in the forwarding table can match one destination address. The router must pick one, and do it in nanoseconds.",
  "The router chooses the entry with the longest matching prefix, that is the most specific one. A simple list search is too slow, so routers use tries (prefix trees) or special hardware memory (TCAM).",
  "Done for every packet. It must be fast enough to keep up with the line ('wire speed'), use little memory and allow quick updates.",
  "Most specific route wins.");
C("soft", "Packet classification", "",
  "A router must treat packets differently by more than the destination: block attacks, give some traffic priority, bill by traffic type.",
  "A list of rules. Each rule matches header fields (source, destination, ports, protocol) and names an action such as permit, deny or prioritise. The matching rule with the lowest cost (the earliest one) wins.",
  "It is the basis of firewalls, QoS and accounting. Done with tries, decision trees or TCAM hardware.",
  "Classification looks at many fields. Plain forwarding looks only at the destination.");
C("soft", "SDN", "Software Defined Networking",
  "A network is made of boxes from different vendors, each configured one by one. It is hard to manage, hard to change and expensive.",
  "Take the brain (control plane) out of the devices and put it into one central controller. The devices become simple forwarders that the controller programs through an open interface.",
  "Gives a global view, central control, automation, faster changes and no vendor lock-in. Data centers are the classic place where it is used.",
  "SDN = separate the control plane from the data plane.", { avoid: ["SDN controller"] });
C("soft", "OpenFlow", "",
  "A central controller needs a standard language to tell switches from any vendor how to handle packets.",
  "The most used protocol between the controller and the switches. A switch holds flow tables. Each entry has match fields, a priority, actions, timeouts and counters. If a packet matches nothing, the switch can ask the controller.",
  "It is the southbound interface of SDN. Introduced in 2008 to allow new ideas to be tried in campus networks.",
  "OpenFlow = match + action rules pushed from the controller.");
C("soft", "Northbound and southbound interface", "",
  "In a software-defined network the controller sits in the middle. It must talk up to applications and down to devices.",
  "Northbound: controller ↔ applications, for example REST. Southbound: controller ↔ forwarding devices, for example OpenFlow or NETCONF.",
  "Standard interfaces on both sides are what make the network programmable and vendor independent.",
  "North = up to the apps. South = down to the switches.", { x: true });
C("soft", "SDN controller", "",
  "Something must hold the complete picture of a software-defined network and turn high-level wishes into rules for each device.",
  "The central brain. It keeps the state of devices, links and hosts, offers a global view to applications and translates their policies into low-level instructions for the switches.",
  "Examples: OpenDaylight, ONOS.",
  "It translates north (what applications want) to south (what switches do).");
C("soft", "NFV", "Network Function Virtualization",
  "Firewalls, load balancers and intrusion detection systems are sold as expensive special boxes. They are slow to deploy and hard to scale.",
  "Run these network functions as software on ordinary servers. The function is separated from the hardware.",
  "Cheaper hardware, new instances in seconds when load grows, automation, quick updates and easy rollback. It fits well together with SDN.",
  "SDN separates control from forwarding. NFV separates functions from hardware.");
C("soft", "IBN", "Intent-Based Networking",
  "An administrator wants to say what the network should achieve, for example 'our data must not leave the EU', without writing device configuration.",
  "The user states an intent, even in plain language. The system translates it into policies and configuration, applies them (using SDN) and then keeps checking that the network really behaves as intended (a feedback loop).",
  "The next step after SDN. It reduces human error and speeds up changes. Translating intent correctly and trusting the automation are still open problems.",
  "From 'how to configure' to 'what the network should do'.");

/* ───────────── Lecture 6: TCP ───────────── */
C("tcp", "Flow control vs congestion control", "",
  "A sender can overload two different things: the receiver and the network in between. TCP has to protect both.",
  "Flow control protects the receiver: the receiver announces how much it can take (receive window, rwnd). Congestion control protects the network: the sender estimates how much the network can carry (congestion window, cwnd). The sender may send the smaller of the two.",
  "Both are always active in TCP. Flow control is exact, congestion control is a guess that is adjusted all the time.",
  "rwnd = receiver's limit. cwnd = sender's guess about the network.", { x: true });
C("tcp", "Slow start", "",
  "A new connection has no idea how much the network can carry. Starting at full speed could cause congestion.",
  "Start with a small window (about 10 packets) and double it every round trip, until a loss happens or a threshold (ssthresh) is reached. After that, grow slowly.",
  "Used at the start of every TCP connection. This is why a web page under about 14 kB loads faster: it fits into the first 10 packets and needs no extra round trip.",
  "Slow start is not slow. It doubles every round trip.");
C("tcp", "AIMD", "Additive Increase, Multiplicative Decrease",
  "Many connections share one link. Each should carefully probe for more speed, but back off hard when the network is full, so they end up sharing fairly.",
  "While all is well, add one packet to the window per round trip. On a loss, cut the window (to half).",
  "The base of classic TCP (Tahoe, Reno). It is fair, but far too slow on fast long-distance links, because getting back to full speed takes very long.",
  "Climb by steps, fall by half.");
C("tcp", "TCP Tahoe", "",
  "The first TCP congestion control had to work somehow: find the capacity, then be careful, and react to losses.",
  "Slow start + AIMD + fast retransmit. After any loss it sets the window back to 1 and begins slow start again.",
  "Historic baseline. It is very cautious, so it loses a lot of speed after every loss.",
  "Tahoe: every loss → window back to 1.");
C("tcp", "TCP Reno", "Fast retransmit and fast recovery",
  "One lost packet should not make the connection wait for a timeout and start again from a window of 1.",
  "Three duplicate ACKs signal a loss. The sender resends that packet at once (fast retransmit) and only halves the window instead of dropping to 1 (fast recovery). NewReno also copes with several losses at once.",
  "The classic loss-based TCP. Its weakness: it treats every loss as congestion, so it is slow on fast or lossy links.",
  "Reno = Tahoe + fast recovery. Halve, do not restart.", { avoid: ["TCP Tahoe", "AIMD"] });
C("tcp", "TCP Vegas", "Delay-based congestion control",
  "Waiting for packets to be lost before slowing down is too late. You want to notice congestion while queues are only starting to fill.",
  "It watches the round-trip time. When the RTT grows, queues are building up, so it reduces the window before any packet is lost.",
  "A different idea from loss-based TCP. FAST TCP is a later version that takes bigger steps when it is far from the ideal rate.",
  "Vegas reacts to delay, not to loss.");
C("tcp", "SACK", "Selective Acknowledgement",
  "Several packets from one window were lost. A normal ACK only says 'I have everything up to here', so the sender resends more than needed.",
  "The receiver reports exactly which blocks of data arrived. The sender resends only the missing ones.",
  "Saves retransmissions when more than one packet is lost.",
  "SACK = resend only what is really missing.");
C("tcp", "Aggressiveness, responsiveness, fairness", "How to judge a congestion control",
  "You need a way to compare congestion control algorithms.",
  "Aggressiveness: how fast it grabs free bandwidth. Responsiveness: how fast it reacts and recovers when conditions change or a loss happens. Fairness: flows sharing a bottleneck get reasonable shares.",
  "Very aggressive algorithms use fast links well but are unfair to others. TCP fairness is not guaranteed.",
  "More aggressive usually means less fair.", { x: true });
C("tcp", "Scalable TCP", "MIMD (and HighSpeed TCP)",
  "On a very fast long-distance link, classic TCP needs a very long time to get back to full speed after a single loss.",
  "Grow the window by a percentage (+1 % per round trip) and on a loss cut it only a little (to 87.5 %). That is multiplicative increase, multiplicative decrease. Recovery time no longer depends on how big the window was. HighSpeed TCP is similar: its steps depend on the current window and it behaves like normal TCP when the window is small.",
  "Built for high-capacity links. Both switch back to normal behaviour on small windows to stay friendly to classic TCP.",
  "MIMD: grow in percent, shrink a little.");
C("tcp", "H-TCP", "",
  "A fast link should be filled quickly, yet the algorithm should stay fair and behave like normal TCP right after a loss.",
  "It stays with AIMD, but the size of the increase depends on the time since the last loss. The longer nothing was lost, the faster it grows.",
  "Keeps the good properties of standard TCP (fairness, responsiveness) while being faster on big links.",
  "H-TCP: no loss for a long time → speed up more.");
C("tcp", "BIC", "Binary Increase Congestion control",
  "After a loss you know two things: the window size that was too big and the reduced one that is safe. The right size is somewhere in between.",
  "It does a binary search between the two: jump to the middle, and if that works, go to the middle of the rest. Far from the target it grows in fixed steps. Once past the old maximum it carefully probes higher.",
  "Former default in Linux. It spends most of the time near the right window size, which is stable. It was seen as still too aggressive on short or slow paths.",
  "BIC = binary search for the right window.", { avoid: ["CUBIC"] });
C("tcp", "CUBIC", "",
  "You want a congestion control that is fast on big links but calm near the point where the last loss happened, and simpler than a binary search.",
  "The window follows a cubic curve of the time since the last loss: fast growth at first, almost flat near the old maximum, then fast again to look for more. After a loss it drops to about 70 %, not 50 %.",
  "The default in Linux today, and common in QUIC. It recovers much faster than Reno on fast long links. It still sees every loss as congestion.",
  "CUBIC = fast, flat, fast. The Linux default.", { avoid: ["BIC"] });
C("tcp", "BBR", "Bottleneck Bandwidth and Round-trip time (from HW4)",
  "A link loses packets at random, for example wireless. Loss-based algorithms keep shrinking the window although the network is not congested at all.",
  "It does not react to loss. It measures the highest delivery rate and the lowest round-trip time it has seen, builds a model of the bottleneck from them and sends at that rate, with packets evenly spaced (pacing).",
  "Much better on lossy links. Downside: it can take a large share of a link and push CUBIC flows aside.",
  "Reno and CUBIC are loss-based. BBR is model-based.");
C("tcp", "ECN", "Explicit Congestion Notification",
  "A router sees its queue filling up. It would like to warn senders before it has to drop packets.",
  "Instead of dropping, the router sets a mark in the IP header. The receiver echoes the mark back and the sender slows down as if a packet had been lost.",
  "Avoids losses and retransmissions. It needs support in routers, which admins must switch on. It is the basis of DCTCP in data centers.",
  "ECN = warn by marking instead of dropping.");
C("tcp", "Quick-Start", "",
  "Slow start wastes round trips at the beginning. The sender would rather ask the network directly how fast it may start.",
  "The sender puts a requested rate into an IP option in its first packet. Every router on the path may lower it. The receiver sends the result back and the sender starts with a matching window.",
  "A nice idea that is not practical: it needs changes in the IP layer and in every router on the path.",
  "Anything that needs all routers to change rarely gets deployed.");
C("tcp", "Tsunami and RBUDP", "UDP data channel + TCP control channel",
  "You must move a huge data set over a fast dedicated link. TCP's congestion control keeps the speed far below what the link can do.",
  "Split the transfer in two: data is blasted over UDP at a chosen rate, and a separate TCP connection carries control messages, mainly the list of packets that went missing and must be sent again.",
  "Used for bulk transfers in research networks. It is not fair to other traffic, so not for the public Internet.",
  "Data over UDP, control over TCP.");
C("tcp", "SCTP", "Stream Control Transmission Protocol",
  "An application wants reliable delivery, but with several independent streams in one connection, and endpoints that have more than one IP address.",
  "A transport protocol that is message-oriented like UDP but reliable, ordered and congestion-controlled like TCP. It supports multiple streams and multi-homing.",
  "An alternative to TCP that never became common on the Internet. Its ideas reappear in QUIC.",
  "SCTP = reliable messages, many streams, many addresses.");
C("tcp", "DCCP", "Datagram Congestion Control Protocol",
  "A streaming application does not want retransmissions, but it should not flood the network either.",
  "An unreliable transport protocol (like UDP) that still does congestion control in a TCP-friendly way.",
  "For real-time traffic that tolerates loss but should behave fairly.",
  "DCCP = UDP with congestion control.");
C("tcp", "Window scaling", "Long fat networks (from HW4)",
  "The window field in the TCP header has 16 bits, so at most about 64 kB can be 'in flight'. On a fast link with long delay that caps the speed far below the link capacity.",
  "During the handshake both sides announce a shift value. From then on the window field is multiplied by 2^shift, allowing windows up to about 1 GB. It only works if both sides offer it.",
  "Needed on 'long fat networks', where bandwidth × round-trip time is large. Buffers must be big enough too.",
  "Window too small → the link can never be filled, however fast it is.");

/* ───────────── Lecture 7: HTTP/2, QUIC, HTTP/3 ───────────── */
C("http", "Head-of-line blocking", "HOL blocking",
  "One slow or lost item at the front of a queue holds up everything behind it, even things that have already arrived.",
  "In HTTP/1.1 a slow response blocks the responses queued after it. In TCP one lost segment blocks all later data from reaching the application until it is resent, because TCP delivers bytes strictly in order.",
  "It is the main reason HTTP kept being redesigned. HTTP/2 fixed it at the application layer, but it stayed in TCP. QUIC removed it at the transport layer.",
  "HTTP/2 fixes HOL in HTTP, not in TCP. QUIC fixes it in transport.", { x: true });
C("http", "Protocol ossification", "",
  "You try to roll out a new TCP option. Firewalls, NATs and other boxes on the path drop or rewrite packets that do not look the way they expect.",
  "Middleboxes make assumptions about how protocols look. Anything new gets broken in the real world, so the protocol can no longer evolve. TCP is heavily affected.",
  "Ways out: encrypt almost everything so middleboxes cannot look inside, show only a tiny header, and implement the protocol in user space so it can be updated quickly. QUIC does all three.",
  "Ossified = frozen. Cure: encryption and user-space code.", { x: true });
C("http", "HTTP/1.1 pipelining", "Persistent connections",
  "Opening a new TCP connection for every request is slow. A client wants to reuse one connection and even send several requests without waiting.",
  "Keep-alive leaves the connection open for more requests. Pipelining sends several requests in a row. The answers must still come back in the same order.",
  "Pipelining was hard to implement, worked badly with proxies and suffers from head-of-line blocking, so it was rarely used. Browsers opened several TCP connections instead.",
  "Pipelining: many requests, but answers strictly in order.");
C("http", "HTTP/2", "",
  "Modern pages load dozens of files. With HTTP/1.1 they queue behind each other or need many parallel TCP connections.",
  "One TCP connection carries many streams. Each request/response is a stream, cut into frames, and frames of different streams are mixed (multiplexing). It is binary, compresses headers (HPACK) and has stream priorities.",
  "Lower latency and better use of one connection. Its limit: all streams share one TCP connection, so one lost packet still blocks all of them.",
  "HTTP/2 = multiplexing over a single TCP connection. TCP becomes the bottleneck.", { avoid: ["HTTP/3"] });
C("http", "HPACK", "Header compression (QPACK in HTTP/3)",
  "Every request repeats almost the same long headers, such as cookies and user agent. That wastes bandwidth.",
  "Headers are compressed with a fixed table of common headers, a dynamic table of headers already used on this connection, and Huffman coding. QPACK is the version adapted for QUIC.",
  "Used in HTTP/2 (HPACK) and HTTP/3 (QPACK). It was designed so compression does not leak secrets like cookies.",
  "Send a short table index instead of the whole header.");
C("http", "Server Push", "HTTP/2 Server Push",
  "The server knows the browser will need style.css right after index.html. Waiting for the browser to ask costs a round trip.",
  "The server sends resources before the client requests them. It announces them with a PUSH_PROMISE. The client can refuse.",
  "An optional HTTP/2 feature. It caused many problems and has been switched off or removed in the big browsers.",
  "Good idea on paper, removed in practice.");
C("http", "QUIC", "",
  "TCP causes head-of-line blocking for multiplexed streams, needs several round trips to set up a secure connection, and cannot be changed because middleboxes block anything new.",
  "A new transport protocol built on top of UDP and run in user space by the application. One connection carries many independent streams, so a loss on one stream does not block the others. Encryption (TLS 1.3) is part of the handshake. Connections are identified by a connection ID.",
  "Proposed by Google in 2013, now an IETF standard and the base of HTTP/3. Being in user space, it can be updated without touching the operating system.",
  "QUIC = reliable, encrypted, multi-stream transport over UDP.", { avoid: ["HTTP/3"] });
C("http", "0-RTT", "Zero round-trip time",
  "A client comes back to a server it talked to before. It would like to send its request at once, without a new handshake.",
  "The client reuses information saved from the earlier session and sends encrypted data in its very first packet.",
  "A QUIC / TLS 1.3 feature that makes repeat connections faster.",
  "0-RTT works only for servers you have met before.");
C("http", "Connection ID", "QUIC connection migration",
  "A phone moves from Wi-Fi to mobile data. Its IP address changes, and with TCP every open connection breaks.",
  "QUIC identifies a connection by an ID, not by the IP addresses and ports. After the change the client simply sends a packet with the same ID and carries on.",
  "Gives seamless mobility at the transport layer.",
  "TCP: connection = addresses + ports. QUIC: connection = ID.");
C("http", "HTTP/3", "",
  "HTTP/2 over TCP still stalls all streams when one packet is lost.",
  "HTTP running over QUIC instead of TCP. Methods, status codes and headers stay the same. It keeps multiplexing, has encryption always on and uses QPACK for headers.",
  "It avoids head-of-line blocking at both the application and the transport layer, and inherits fast handshakes and connection migration from QUIC.",
  "HTTP/3 = HTTP over QUIC over UDP.", { avoid: ["HTTP/2", "QUIC"] });

/* ───────────── Lecture 8: P2P systems ───────────── */
C("p2p", "Client-server vs peer-to-peer", "",
  "You design a distributed application and must decide where the work is done and how the parts find each other.",
  "Client-server: one reliable server waits for clients; clients never talk to each other directly. Peer-to-peer: every node is client and server at once, and peers talk directly.",
  "Client-server is easier to build, manage and secure, but capacity costs money and the server can fail. P2P scales for free (every peer adds capacity) and survives failures, but it is complex, peers are unreliable and finding things is hard.",
  "P2P: capacity grows with every user. Its price is complexity.", { x: true });
C("p2p", "Overlay network", "",
  "Peers are spread across the Internet. They need their own network for finding each other, independent of the physical cables.",
  "A virtual network on top of the real one. A 'link' is just a TCP connection or UDP messages between two peers. Distance is counted in peer-to-peer hops.",
  "Used for discovery and search. The content itself usually travels directly over IP. Overlay neighbours can be on different continents, so peers should pick neighbours with low latency.",
  "One overlay hop can cross the whole planet.");
C("p2p", "Bootstrap nodes", "Initial peer discovery with well-known peers",
  "A freshly installed client knows nobody. Ordinary peers come and go and change IP addresses, so any list of them is soon out of date.",
  "The installer contains the addresses of a few well-known nodes that are always online. The new client contacts one of them and learns other peers from it.",
  "The standard way to join a decentralized network. These nodes are only needed for joining, not for searching, so they do not become a bottleneck.",
  "You only need to find one live peer. The rest you learn from it.");
C("p2p", "Member propagation", "",
  "A peer has found one other peer. It needs more neighbours, without any central list.",
  "It asks the peers it knows for their lists. Each peer keeps a partial list of members and replaces those that went offline with new ones learned from neighbours.",
  "This is how a decentralized network keeps itself connected while peers join and leave.",
  "Nobody needs to know everybody.");
C("p2p", "Keep-alive with expiry", "Liveness checks in a directory",
  "A directory shows users as online, but calls to them fail. They closed the laptop or lost power and never said goodbye.",
  "Clients send a small 'I am alive' message regularly. The directory removes an entry after a few missed messages.",
  "Needed because peers that crash cannot send a 'going offline' message. The interval is a trade-off: too long gives a stale list, too short overloads the server.",
  "Entries must expire unless the client keeps proving it is alive.");
C("p2p", "Diameter and average degree", "Overlay quality",
  "You need to judge whether an overlay has a good shape.",
  "Diameter: the longest distance between any two peers. Keep it small. Average degree: the average number of neighbours per peer. More neighbours mean better fault tolerance but more messages, so keep it moderate.",
  "Avoid long chains and avoid the overlay splitting into parts.",
  "Few neighbours → long chains → large diameter.", { x: true });
C("p2p", "Random mesh", "",
  "You want the simplest possible overlay for many peers that are all about equally strong.",
  "Each peer connects to a handful of other peers it happens to find. The result is a random structure where every peer has a similar number of neighbours.",
  "Easy to build and fits well with flooding searches, which create a lot of traffic. Neighbours may be far apart, so prefer low-latency peers.",
  "Random mesh + flooding = simple but noisy.");
C("p2p", "Super-peers", "Tiered (hierarchical) overlay",
  "Peers differ a lot. Some are fast, have a public IP and are online for weeks. Others are weak and online for an hour. The weak ones keep breaking the routing.",
  "Strong peers become super-peers and do the routing and searching. Every weak 'leaf' peer attaches to one super-peer, forwards nothing and holds no routing state.",
  "Weak peers no longer disturb the network. New duty: when a super-peer leaves, its leaf peers must be attached somewhere else. A leaf should pick the super-peer with the lowest round-trip time.",
  "Leaves ask, super-peers do the work.");
C("p2p", "Ordered lattice", "Grid overlay, CAN",
  "You want an overlay where the position of a peer has a meaning that can be used to locate data.",
  "Peers arrange themselves in a regular grid. Each has 4 neighbours (in two dimensions) and messages travel along the axes. Coordinates in the grid can be used as keys.",
  "It is the base of content addressable networks (CAN), a kind of distributed hash table. Joining and leaving peers distort the grid and must be handled.",
  "Lattice: position = key.");
C("p2p", "Centralized P2P", "Napster model",
  "You have little money and one small server. Users exchange heavy content (music files, voice calls) that the server could never carry.",
  "A central server keeps the index: who is online and who has what. Peers ask the server where to find something, then exchange the data directly with each other.",
  "Simple to build, with fast and reliable lookups. Downsides: the server is a single point of failure and a bottleneck, and its capacity does not grow with the users. Example: Napster (around 2000).",
  "Central index, direct data transfer.");
C("p2p", "Unstructured decentralized P2P", "Gnutella model",
  "There must be no central server that could fail or be shut down. Peers should join and leave freely.",
  "Every peer keeps its own data and a few neighbours. There is no rule about where data lives. A search is flooded: sent to the neighbours, who pass it on, limited by a hop count (TTL).",
  "Robust and simple to join. But flooding creates many messages, and there is no guarantee to find something unless the whole network is searched. Example: early Gnutella.",
  "Unstructured: nobody knows where things are, so you must ask around.");
C("p2p", "Structured P2P", "DHT-based system",
  "Flooding is too expensive with millions of peers. You want every lookup to finish in a small, predictable number of steps.",
  "There is a strict rule: a hash of the key decides which peer is responsible for it. A request is passed from peer to peer, each time to one whose ID is closer to the key.",
  "Lookup cost is bounded and an existing item is always found. The price is maintenance: when peers join or leave, keys must be moved and routing tables repaired.",
  "Structured: guaranteed lookup, paid for with maintenance.");
C("p2p", "Hybrid P2P", "",
  "A central server finds things fast but does not scale. A pure decentralized network scales but searches slowly. You want both advantages.",
  "No central servers, but the more powerful peers are chosen as super-peers that act as small servers for the ordinary peers attached to them. Searching means asking super-peers.",
  "Keeps the scalability of P2P with faster lookups. Examples: Skype, KaZaA.",
  "Hybrid = decentralized, with super-peers playing server.", { avoid: ["Super-peers"] });
C("p2p", "BitTorrent", "",
  "Many people want the same large file. One server would be overloaded. Downloaders should help each other.",
  "The file is cut into pieces. A torrent file lists the hash of each piece. A tracker or a DHT tells you which other peers are sharing the file (the swarm). Peers exchange pieces directly and check each piece against its hash. A peer with the whole file is a seed, one still downloading is a leecher.",
  "The best known file sharing system today. Finding peers, transferring data and checking integrity are three separate mechanisms.",
  "The tracker only introduces peers. It does not carry file data.");
C("p2p", "Rarest-first and choking", "BitTorrent piece selection",
  "In a swarm some pieces of the file are held by very few peers and could vanish. Some peers also download without giving anything back.",
  "Rarest-first: download the pieces that the fewest peers have first, so they spread. Choking: a peer limits its upload slots and prefers peers that upload to it.",
  "Rarest-first makes the swarm survive peers leaving. Choking rewards sharing.",
  "Rare pieces first. Give to those who give.");
C("p2p", "Bitcoin network", "P2P in cryptocurrencies",
  "Thousands of nodes must all learn about every new transaction and block, with no central coordinator.",
  "Each node connects to a few neighbours. A new transaction or block is passed on by gossip. Every full node checks the rules itself before relaying it.",
  "The P2P network only spreads information. Which history is accepted is decided by the consensus rules (in Bitcoin, the chain with the most proof of work).",
  "Gossip spreads the news. It does not create agreement.");
C("p2p", "Skype", "The rise and fall of a P2P telephone",
  "A company wants to offer voice calls to millions of people with almost no server costs.",
  "Three roles: ordinary hosts behind NAT, supernodes (strong peers with public IPs acting as directories and relays), and one central login server. User locations were kept in a DHT. Supernodes helped peers behind NAT connect directly.",
  "It grew cheaply because every capable PC added capacity. After Microsoft bought it, the P2P design was dropped: firewalls got stricter, companies did not want their data wandering over strangers' PCs, supernodes are too heavy for phones, and Microsoft had plenty of servers.",
  "P2P made Skype cheap. Phones and corporate customers ended it.", { x: true });

/* ───────────── Lecture 9: P2P lookup and routing ───────────── */
C("look", "Flooding", "Breadth-first search with TTL",
  "A peer in an unstructured network wants to find a resource and nobody has any hint about where it is.",
  "The peer sends the query to all neighbours, they send it to all of theirs, and so on. A time-to-live (TTL) limits how many hops it travels. Peers that have the resource answer.",
  "Robust and simple, used by Gnutella. Each extra hop multiplies the number of messages, and a low TTL may miss distant content.",
  "A higher TTL finds more, but the messages grow roughly exponentially.");
C("look", "Depth-first search", "FreeNet style",
  "Sending a query to all neighbours at once creates too many messages.",
  "Each node sends the query only to its most promising neighbour. If no answer comes back in time, it tries the next best neighbour.",
  "Far fewer messages than flooding, but it can take longer. Used by FreeNet.",
  "One neighbour at a time, go deep.");
C("look", "Iterative deepening", "",
  "Most searches can be answered by nearby peers. Flooding with a big hop limit every time is wasteful.",
  "Search in rounds with a growing radius: first a small depth, and only if the result is not good enough, repeat with a larger depth, and so on up to a maximum.",
  "Saves messages when the answer is usually close.",
  "Search near first, wider only if needed.");
C("look", "Directed BFS", "and Intelligent Search",
  "Flooding asks every neighbour, also those that never return anything useful.",
  "A peer forwards the query only to a chosen subset of neighbours. It picks them from past statistics: who returned the most results, who answered fastest. Intelligent Search goes further and ranks neighbours by how relevant they were for similar queries.",
  "Cuts the number of messages a lot. Works well when similar queries repeat.",
  "Ask only the neighbours that were useful before.");
C("look", "Random walk", "k-walker",
  "You want a search with very few messages and no knowledge about the neighbours at all.",
  "The query is handed to one randomly chosen neighbour, which hands it to one random neighbour, and so on until the result is found or the TTL runs out. With k walkers the source starts k such walks at once.",
  "Very cheap in messages, but slow. k walkers speed it up while messages only grow linearly.",
  "A walker wanders, a flood explodes.");
C("look", "Interest-based shortcuts", "",
  "Peers that had what you wanted before will probably have what you want next.",
  "After a successful search, the peer adds a direct extra link to the peer that had the answer. Next time it asks these shortcut peers first and only then falls back to the normal search.",
  "Speeds up search when users have stable interests. Only the most useful shortcuts are kept.",
  "Remember who helped you and ask them first.");
C("look", "Gossiping", "Epidemic dissemination",
  "New information must reach all peers quickly, with no coordinator and no peer knowing the whole network.",
  "Each peer regularly exchanges information with a few randomly chosen peers, who repeat this. News spreads like a rumour. Push: I send you my news. Pull: I ask you for news. Push-pull: both.",
  "Used to spread updates, detect failed peers and monitor the network. Most widely used in cryptocurrencies (Bitcoin, Ethereum).",
  "Everyone tells a few others, and soon everybody knows.");
C("look", "Epidemic search controls", "TTL, duplicate suppression, fanout",
  "A flooded or gossiped query can circle around the network and create a storm of messages, especially where there are loops.",
  "Limits on spreading: a hop limit (TTL), a unique query ID so each peer handles a query only once (duplicate suppression), a cap on how many neighbours are contacted (fanout), forwarding only with some probability, and time limits.",
  "A trade-off: less spreading means less traffic, but a lower chance to find the resource.",
  "Less traffic always costs some chance of success.");
C("look", "DHT", "Distributed Hash Table",
  "Millions of peers must store and find key-value pairs (such as username → address) without any server and without flooding.",
  "One big hash table is split among the peers. Hash the key, and the peer whose ID is closest is responsible for it. A lookup is routed step by step to that peer, typically in about log N steps.",
  "The dominant design for structured P2P networks: Chord, CAN, Pastry, Tapestry, Kademlia.",
  "Hash the key → find the responsible peer → O(log N) hops.", { avoid: ["Chord", "Kademlia", "Pastry and Tapestry"] });
C("look", "Chord", "",
  "You want the simplest DHT to understand: where does each key live and how do I get there fast?",
  "Peers and keys are hashed onto one ring of IDs. A key belongs to the first peer clockwise from it (its successor). Each peer keeps a finger table with shortcuts to peers further and further around the ring, so each step covers a big part of the remaining distance.",
  "The classic teaching example of a DHT. With only successor links a lookup takes O(N) steps, with finger tables O(log N).",
  "Chord = ring + finger table.", { avoid: ["DHT"] });
C("look", "Pastry and Tapestry", "Prefix routing",
  "You want a DHT where a message gets closer to its target one digit at a time.",
  "IDs are written as strings of digits. A data item is stored on the node whose ID shares the longest prefix with the item's ID. At each hop the message goes to a node that matches one more digit. A leaf set of the numerically closest nodes is the fallback. Tapestry does the same with suffixes.",
  "Examples of specialised DHT designs with O(log N) routing.",
  "Pastry matches prefixes, Tapestry matches suffixes.", { avoid: ["DHT"] });
C("look", "Kademlia", "",
  "You need a DHT that works in real, very large networks where peers come and go all the time.",
  "The distance between two IDs is their XOR. Each node sorts its contacts into buckets by distance (k-buckets). A lookup asks the closest known nodes for even closer ones, several in parallel, until nothing closer is found. Values are copied to several close nodes.",
  "The most widely used DHT today: BitTorrent, Ethereum. Lookups take O(log N) steps.",
  "Kademlia = XOR distance + k-buckets.", { avoid: ["DHT"] });
C("look", "Super-peer lookup", "Routing in hybrid networks",
  "In a network with strong and weak peers, a weak peer wants to find a resource without taking part in routing.",
  "1) The client sends the query to its super-peer. 2) The super-peer checks its own directory or forwards the query to the super-peer that knows. 3) The address of the peer holding the resource is returned. 4) The two peers exchange data directly.",
  "Used by Skype and KaZaA. The super-peers can be organised among themselves, for example as a DHT.",
  "Ask your super-peer, get an address, then connect directly.");

/* ───────────── Lecture 10: IoT, edge, CDN, data centers ───────────── */
C("dc", "Horizontal scaling", "vs vertical scaling",
  "One server cannot keep up any more. Adding CPU and RAM to a single machine has physical limits, and the machine stays a single point of failure.",
  "Vertical scaling: a bigger machine. Horizontal scaling: many servers or microservices behind a load balancer. Cloud adds autoscaling to handle bursts.",
  "Horizontal scaling removes the single point of failure and handles spikes. It does not fix distance: far-away users still have high latency. That is what CDNs and edge computing are for.",
  "Vertical = bigger box. Horizontal = more boxes.");
C("dc", "IEEE 802.15.4", "Low-rate wireless: Zigbee, Thread",
  "Battery-powered sensors in a house must talk over short distances for years. Wi-Fi uses far too much energy.",
  "A standard for low-rate, low-power personal area radio. Zigbee (home automation, mesh network) and Thread (IP-based) are built on it. Bluetooth Low Energy plays a similar role for wearables, usually with a phone as gateway.",
  "For short-range, low-data, low-power devices. Wi-Fi only makes sense for devices with mains power, like cameras.",
  "In IoT the big differences are in layers 1–2, because of power.");
C("dc", "LoRaWAN", "LoRa long-range radio",
  "Sensors on fields kilometres away send a tiny reading a few times a day and must run on a battery for years.",
  "LoRa is a low-power long-range radio technology on licence-free frequencies. In LoRaWAN the end devices talk to gateways, which pass the data to a central server (star of stars).",
  "For small, rare messages: smart agriculture, remote sensors, asset tracking. Not for frequent or continuous data such as video.",
  "Long range, low power, very little data.", { avoid: ["NB-IoT and LTE-M"] });
C("dc", "NB-IoT and LTE-M", "Cellular IoT",
  "IoT devices are spread over a whole country and move around. You do not want to build your own radio network.",
  "Cellular standards for IoT in licensed spectrum. The mobile operator runs the infrastructure and gives wide coverage, power saving and mobility.",
  "When you need wide-area coverage and managed mobility and can pay an operator.",
  "LoRaWAN: your own gateways, free spectrum. NB-IoT: the operator's network.", { avoid: ["LoRaWAN"] });
C("dc", "6LoWPAN", "IPv6 over low-power wireless",
  "Tiny radio devices can only send very small frames (about 127 bytes), but IPv6 expects at least 1280 bytes and has a 40-byte header.",
  "An adaptation layer that makes IPv6 fit on IEEE 802.15.4: it compresses the IPv6 header, splits packets to fit small frames and supports mesh routing.",
  "Lets constrained devices be normal IPv6 nodes that can be reached from the Internet.",
  "6LoWPAN = squeeze IPv6 into tiny frames.");
C("dc", "MQTT", "",
  "Thousands of sensors produce readings. Dashboards, alert services and others each want some of them. Senders and receivers should not need to know each other.",
  "Publish/subscribe through a broker. A sensor publishes a message to a topic (for example factory/line1/motor7/temperature). The broker delivers it to everyone subscribed to that topic. Runs over TCP.",
  "For telemetry and event-driven systems.",
  "MQTT = publish/subscribe via a broker.", { avoid: ["CoAP"] });
C("dc", "CoAP", "Constrained Application Protocol",
  "A very weak device should offer a web-like interface (GET, PUT…), but HTTP over TCP is too heavy for it.",
  "A REST-like request/response protocol that runs over UDP, often secured with DTLS. It uses the familiar methods GET, POST, PUT, DELETE.",
  "For constrained devices that you want to address like small web servers.",
  "CoAP = lightweight HTTP over UDP.", { avoid: ["MQTT"] });
C("dc", "IoT gateway", "",
  "Zigbee or Bluetooth devices do not speak IP, but their data must reach the Internet.",
  "A device between the things and the IP network. It bridges non-IP devices to IP, translates protocols, tidies up the data and enforces local rules.",
  "Optional, but usual for non-IP devices. It is also the natural place to run edge computing.",
  "The gateway translates between 'thing language' and IP.");
C("dc", "Edge computing", "and fog computing",
  "Sending every raw sensor reading or video frame to a distant cloud is slow, costs bandwidth and stops working when the Internet link is down.",
  "Do part of the computing close to where the data is created: on gateways or local servers. They filter, combine and buffer data, make quick local decisions and send only what is needed to the cloud. Fog is a middle tier, such as a regional server.",
  "Use it for low latency, less traffic and for keeping things running during outages. The cloud stays better for large-scale analysis and long-term storage.",
  "Edge = compute near the data. It moves network complexity around, it does not remove it.");
C("dc", "Edge-cloud continuum", "",
  "Where a workload should run changes over time. A fixed split between devices, edge and cloud is too rigid.",
  "Devices, edge and cloud are treated as one coordinated environment. Data and applications can move between the tiers as needed. Enabled by containers and orchestration (Kubernetes), NFV, and edge computing built into mobile networks (MEC, 5G).",
  "Combines the low latency of the edge with the capacity of the cloud.",
  "One environment from device to cloud, where workloads can move.");
C("dc", "CDN", "Content Delivery Network",
  "Users all over the world load the same videos and images from one origin server. Far-away users get high latency and the origin is overloaded.",
  "A network of servers spread around the world that keep cached copies of the content. A user is served by a nearby edge server. On a cache miss, the edge server fetches the content from the origin.",
  "Reduces latency and load on the origin, and improves availability. Used for video streaming, e-shops, news, games and software downloads. Providers: Cloudflare, Akamai.",
  "CDN = cached copies close to the users.");
C("dc", "Anycast + BGP", "Steering users to the nearest CDN node",
  "A user's request must reach the nearest copy of a service, and the user's device should not have to choose anything.",
  "All CDN nodes use the same IP address and each announces it with BGP. Internet routers pick the shortest path to that address by themselves, so the packets arrive at the nearest node.",
  "One of the two common ways to pick a CDN node. Routing does all the work.",
  "Same IP everywhere, routing picks the closest.", { avoid: ["GeoDNS"] });
C("dc", "GeoDNS", "DNS-based CDN selection",
  "A user's request should go to a server in the user's region, and you want to decide this when the name is resolved.",
  "The DNS server holds several IP addresses for one name, each tied to a location. It looks up where the client's IP is (in a geoip database) and returns the address of a server close to it.",
  "The other common way to pick a CDN node.",
  "The DNS answer depends on where you ask from.", { avoid: ["Anycast + BGP"] });
C("dc", "East-west traffic", "and the weakness of the tree topology",
  "In a data center most traffic flows between servers, not to and from the Internet. The classic design was not built for that.",
  "North-south = traffic between the data center and the outside. East-west = traffic between servers inside. The classic tree (access → aggregation → core) pushes all traffic upwards.",
  "Problems of the tree: hot spots on shared links, few alternative paths, and one failure cuts off a whole subtree.",
  "Much more happens inside the data center than at its border.", { x: true });
C("dc", "Leaf-spine topology", "Fat-tree, Clos networks",
  "The upper layers of a tree-shaped data center network are a bottleneck and a single failure cuts off many servers.",
  "Build the network from many small switches with many parallel paths. Leaf-spine: servers connect to leaf switches, and every leaf connects to every spine. Fat-tree: more parallel links in the upper layers. Both are Clos networks.",
  "Many equal paths, predictable latency (leaf → spine → leaf) and easy growth by adding leaves or spines. Costs more switches and cabling.",
  "Every leaf connects to every spine.");
C("dc", "Oversubscription", "and bisection bandwidth",
  "You want to know whether the uplinks of a rack can carry what the servers in it can produce.",
  "Oversubscription = total bandwidth towards the servers compared with the total uplink bandwidth. Bisection bandwidth = total capacity of the links that cross a cut splitting the network into two halves.",
  "High oversubscription means queues and drops when the servers get busy. High bisection bandwidth means the two halves can talk freely.",
  "Servers can send more than the uplinks can carry → congestion.", { x: true });
C("dc", "DCTCP", "Data Center TCP",
  "In a data center many flows start at once and come in bursts. Normal TCP only reacts after packets are lost and then cuts its speed too hard.",
  "Switches mark packets (ECN) as soon as their queue passes a threshold. The receiver reports the marks. The sender works out what share of its packets was marked and shrinks its window in proportion to that.",
  "Keeps queues short and latency predictable inside data centers.",
  "DCTCP = ECN marks + a gentle, proportional slow-down.", { avoid: ["MPTCP"] });
C("dc", "MPTCP", "Multipath TCP",
  "A device has several paths available (Wi-Fi and mobile data, or many parallel paths in a data center) but one TCP connection uses only one.",
  "One logical TCP connection is split into several subflows over different paths. Data is spread over them and put back in order at the receiver.",
  "First meant for phones (seamless switching, more throughput), also useful in data centers.",
  "One connection, many paths.", { avoid: ["DCTCP"] });
C("dc", "TLS termination", "Reverse proxy",
  "Every application server spends a lot of CPU on encryption and keeps its own certificates.",
  "HTTPS is decrypted once at the edge of the data center, by a load balancer or reverse proxy. Behind it the application servers get plain traffic.",
  "Takes crypto work off the application servers, puts certificates in one place and lets a web application firewall inspect the traffic.",
  "Decrypt once at the door.");

/* ───────────── Lecture 11: Ad-hoc networks ───────────── */
C("manet", "Wireless ad-hoc network", "",
  "There is no infrastructure: it was destroyed in a disaster, it is too expensive to build, or there is no time (rescue and military operations).",
  "A network built on demand by the participants themselves. Every node is both a host and a router and forwards packets for the others over several radio hops. There is no central control. Nodes organise themselves and the topology keeps changing.",
  "Fast to set up and no single point of failure. The two hard problems are medium access (who may send when) and routing (which path).",
  "Ad hoc = 'for this purpose'. Every node is also a router.", { x: true });
C("manet", "MANET, VANET and WSN", "Kinds of ad-hoc networks",
  "Different ad-hoc networks have different nodes and movement, and so need different protocols.",
  "MANET: mobile nodes moving more or less randomly (rescuers, soldiers). VANET: the nodes are cars, which move in an organised way along roads, so more specialised routing is possible. WSN: many small, cheap, mostly static sensor nodes that measure the environment.",
  "MANET nodes have more energy and computing power and move a lot. WSNs are dense, large, very limited in energy and often have no unique addresses.",
  "In all of them the lifetime of the whole network matters more than any single node.", { x: true });
C("manet", "Hidden terminal problem", "",
  "Two senders cannot hear each other, for example because a building is between them. Both transmit to the same receiver, which is in range of both.",
  "Each sender listens, hears a free channel and transmits. The two packets collide at the receiver. Listening longer does not help, because the senders will never hear each other.",
  "A basic problem of wireless medium access. The cure is to let the receiver warn everyone near it (RTS/CTS).",
  "Hidden terminal → collision at the receiver.", { x: true });
C("manet", "Exposed terminal problem", "",
  "A node hears a neighbour transmitting and stays quiet, although its own transmission to a different node would not disturb anyone.",
  "The node is 'exposed' to a nearby sender and needlessly blocks itself.",
  "The other basic problem of wireless medium access. It wastes capacity instead of causing collisions.",
  "Hidden = sends when it should not. Exposed = stays silent when it could send.", { x: true });
C("manet", "BTMA", "Busy Tone Multiple Access",
  "Nodes near a receiver should stay silent while a transmission is going on, and the radios have a second channel free for signalling.",
  "The channel is split into a data channel and a control channel. A node first checks for a busy tone on the control channel. If there is none, it switches the tone on and starts sending data.",
  "It informs others during the transmission. Drawbacks: needs a separate channel and uses the bandwidth poorly.",
  "Busy tone = an 'occupied' light on a second channel.");
C("manet", "MACA", "Multiple Access Collision Avoidance (RTS/CTS)",
  "Two teams on opposite sides of a building cannot hear each other but both reach the same coordinator. Their messages collide there. The radios have only one channel.",
  "The sender sends a short Request to Send (RTS). The receiver answers with Clear to Send (CTS). Both carry the length of the coming transmission. Every node that overhears one of them stays silent for that time. Then data and an ACK follow.",
  "Solves the hidden terminal problem on a single channel. The key is the CTS: the hidden node cannot hear the sender, but it does hear the receiver.",
  "It is the receiver's CTS that silences the hidden node.");
C("manet", "PCM", "Power-Control MAC",
  "A wearable sends data to a hub one metre away at full radio power. That wastes its tiny battery.",
  "RTS and CTS are sent at full power. From the strength of the received RTS the node works out the lowest power the receiver can still decode. Data and ACK are sent at that lower power.",
  "Saves transmission energy. Works with any RTS/CTS protocol. RTS and CTS stay at full power so that every node that could interfere hears the handshake and stays quiet.",
  "Loud handshake, quiet data.");
C("manet", "S-MAC", "Sensor-MAC",
  "Sensors send a few milliseconds of data every 10 minutes, yet their batteries die in weeks. The radio is on all the time, waiting for packets that rarely come.",
  "Nodes switch the radio off most of the time and wake up only for short listen periods. Each node shares its sleep schedule with its neighbours in SYNC packets, and neighbours adopt the same schedule, so they are awake together. While awake they use RTS/CTS.",
  "For networks with little traffic, where idle listening is the biggest waste of energy.",
  "Sleep most of the time, wake up together.");
C("manet", "Sources of energy waste", "Idle listening, overhearing, collisions, overhead",
  "You must design a MAC protocol for battery-powered nodes and need to know where the energy goes.",
  "Collisions: packets must be sent again. Overhearing: receiving packets meant for someone else. Idle listening: the radio is on, waiting for packets that may never come. Protocol overhead: control packets.",
  "In networks with little traffic, idle listening is usually the biggest waste.",
  "A radio that only listens still uses energy.", { x: true });
C("manet", "Proactive routing", "",
  "A convoy talks all the time and emergency messages must go out with no delay. The radios run on the trucks' engines, so energy is not a problem.",
  "Routes to all nodes are found before they are needed, by regularly exchanging topology information. A route is always ready.",
  "Low latency, at the price of constant overhead even when nobody sends anything. Good for small networks with steady traffic and plenty of energy. Examples: DSDV, OLSR.",
  "Proactive: low delay, high overhead.");
C("manet", "Reactive routing", "",
  "Rescuers' radios are silent most of the time and must last a 12-hour shift on battery. A second of delay before the first message is fine.",
  "A route is searched only when a node has something to send, by flooding a route request. During silence there is no routing traffic.",
  "Saves energy and bandwidth when traffic is rare and bursty. Costs: a delay before the first packet, and every broken route must be found again, so it gets worse as nodes move more. Examples: DSR, AODV.",
  "Reactive: low overhead, higher delay.");
C("manet", "DSDV", "Destination Sequence Distance Vector",
  "You want the simplest protocol that always has a route to everyone in a small ad-hoc network.",
  "A proactive distance vector protocol inspired by RIP. Neighbours regularly exchange their whole routing tables. Sequence numbers (age information) keep routes fresh and prevent loops.",
  "Simple, but every node stores a route to every other node and the overhead is high, so it does not scale.",
  "DSDV = RIP for ad-hoc networks.", { avoid: ["Proactive routing"] });
C("manet", "OLSR", "Optimized Link State Routing",
  "You want always-ready routes in a large, dense ad-hoc network, but flooding link information through every node costs too much.",
  "A proactive link state protocol. Each node chooses a few neighbours as multipoint relays (MPRs). Only they forward the broadcasts, and together they still reach all two-hop neighbours.",
  "Suitable for large and dense networks, because MPRs cut the flooding a lot.",
  "OLSR = link state where only MPRs re-broadcast.", { avoid: ["Proactive routing"] });
C("manet", "DSR", "Dynamic Source Routing",
  "Nodes should keep no routing tables at all. A route should be found only when needed and travel with the packet.",
  "Reactive. The sender floods a Route Request (RREQ). Every node that forwards it adds its own ID. The destination sends a Route Reply (RREP) back with the complete path. Data packets then carry the whole route in their header.",
  "Good for small, lightly loaded networks. Downside: every packet carries the whole path.",
  "DSR = the packet carries its own route.", { avoid: ["Reactive routing"] });
C("manet", "AODV", "Ad hoc On-demand Distance Vector",
  "You want routes on demand, but without making every data packet carry the full path.",
  "Reactive, with the same route request / route reply discovery. But each node on the path remembers where the request came from and keeps a routing table entry. A node that already knows a route may answer for the destination.",
  "Less per-packet overhead and quicker setup than source routing. Its successor is DYMO.",
  "AODV = on demand, with the route stored in the nodes.", { avoid: ["Reactive routing"] });
C("manet", "Data-centric forwarding", "",
  "Cheap sensors have no unique addresses, and nobody wants to assign any. The base station only cares about one kind of report, for example fire risk.",
  "Messages are forwarded by what they contain, not by a destination address. A sink announces its interest ('send me fire-risk reports'), and nodes pass matching data towards whoever asked.",
  "Typical for sensor networks. No addresses needed and simpler self-management. The overhead for a single isolated message is higher than with address-based routing.",
  "Address-based: 'deliver to node 2'. Data-centric: 'deliver to whoever wants temperature'.");
C("manet", "Hierarchical routing", "vs flat routing",
  "The network grew to hundreds of nodes. Every node runs the same algorithm and the routing messages now fill most of the channel.",
  "Flat: all nodes do the same thing, which is simple, but the overhead grows fast with the number of nodes. Hierarchical: some nodes get extra routing duties for the nodes around them.",
  "Hierarchy scales better. Give the extra work to nodes that can afford it, those with big batteries and strong antennas.",
  "Flat is simple. Hierarchical scales.");
C("manet", "Source routing", "vs table-driven routing",
  "You must decide whether the path is stored in every node on the way or inside the packet.",
  "Table-driven: each node only knows the next hop. Small overhead, but loops can form. Source routing: the packet carries the complete route. Loops are easy to avoid, but every packet is bigger.",
  "DSR is source routing. AODV and DSDV are table-driven.",
  "Next hop in a table, or the whole route in the packet.", { x: true });
C("manet", "Geographic routing", "",
  "Nodes know where they are (GPS). Keeping routing tables up to date in a moving network is expensive.",
  "No routing tables. A node sends the packet to the neighbour that lies in the direction of the destination's position.",
  "Reduces routing overhead, but every node needs GPS or something similar. Examples: GPSR, LAR, DREAM.",
  "Send it towards the destination's coordinates.");
C("manet", "Energy-aware routing", "",
  "All reports use the path with the least transmission energy, so the same few nodes near the base station relay everything. They die first and cut off the rest, while other nodes still have full batteries.",
  "Routing takes the nodes' batteries into account. Either minimise the energy used per packet, or spread the load by preferring nodes with more energy left, even if the path costs a little more.",
  "Use it when the lifetime of the whole network is what counts.",
  "Prefer nodes with more battery left, to keep the whole network alive.");
C("manet", "P2P overlay on a MANET", "",
  "An app builds a P2P overlay with random neighbours on top of phones connected by radio. Lookups work, but they are slow and drain batteries, even between people standing close together.",
  "A neighbour in the overlay is not necessarily a neighbour in the radio network. One overlay hop may be relayed over many radio hops by the MANET routing, and each one costs energy.",
  "A MANET is a platform for P2P applications, but P2P designs from the Internet must be changed so that overlay neighbours are also physically close.",
  "One overlay hop ≠ one radio hop.", { x: true });

/* ───────────── Lecture 12: Multimedia and gaming ───────────── */
C("mm", "Real-time vs non-real-time media", "",
  "Different kinds of data need very different things from the network.",
  "Non-real-time (text, files, images): no strict delay limits, but often no errors allowed, so use TCP. Real-time (audio, video): strict limits on delay and jitter, but a little loss is fine, so use UDP. Interactive use like a phone call is delay intolerant; a webcast is delay tolerant.",
  "Decides which protocol and which error repair to use.",
  "Files: no loss, delay is fine. Calls: no delay, small loss is fine.", { x: true });
C("mm", "Delay and jitter", "",
  "A video call feels bad although the bandwidth is high enough.",
  "Delay = how long a packet travels from source to destination. People accept about 100–200 ms in a conversation. Jitter = how much that delay varies from packet to packet. Delay is made of processing, transmission, propagation, and routing and queuing delay.",
  "Propagation delay is limited by the speed of light and cannot be reduced. Queuing delay in routers is random and is the main cause of jitter. It can be reduced with IntServ, DiffServ or MPLS.",
  "Propagation delay is physics. Queuing delay makes the jitter.", { x: true });
C("mm", "Lossy vs lossless compression", "",
  "Media is far too large to send as it is.",
  "Lossless: the receiver gets exactly the original data. Lossy: details people hardly notice are thrown away, so the result is much smaller but not identical.",
  "Lossless for text and files. Lossy for audio, images and video. Compressing takes time, so compressed video has higher latency than uncompressed.",
  "Compression saves bandwidth but adds delay.", { x: true });
C("mm", "ARQ", "Automatic Retransmission Request",
  "Some data must arrive complete and correct, whatever time it takes.",
  "The receiver's acknowledgements show what is missing, and the sender sends the missing packets again (active repair).",
  "For applications that cannot tolerate errors, like file transfer. Bad for interactive audio and video: the resent packet arrives too late.",
  "ARQ = repair by sending again. Reliable but slow.");
C("mm", "FEC", "Forward Error Correction",
  "In a live call there is no time to ask for a lost packet again.",
  "The sender adds extra repair data to the stream. The receiver can rebuild lost packets from it. Examples: parity packets (XOR), Reed-Solomon codes, or a second copy of the audio in lower quality.",
  "For real-time streams. It costs extra bandwidth. The media-dependent variant (low-quality copy) adds very little delay, which suits interactive use.",
  "FEC = send extra now, so nothing has to be sent again later.");
C("mm", "Interleaving", "",
  "A single lost packet makes one long, clearly audible gap in the audio. You cannot spend any extra bandwidth.",
  "Before sending, the small media units are reordered so that units that belong next to each other travel in different packets. The receiver restores the order. A lost packet then causes several tiny gaps instead of one big one.",
  "Needs no extra bandwidth but adds delay, so it is not good for interactive applications.",
  "Interleaving = spread the damage out.");
C("mm", "Error concealment", "",
  "A packet of a stream is lost and nothing was prepared in advance. The receiver must cope by itself.",
  "The receiver hides the gap: it inserts silence, noise or a repeat of the last packet (insertion), estimates the missing part from the packets around it (interpolation), or regenerates it from the decoder state.",
  "Works for error-tolerant media, small loss rates and short packets. It needs nothing from the sender.",
  "Concealment = the receiver covers up the gap.");
C("mm", "Multicast", "native and application-level",
  "One source sends the same live stream to many receivers. Sending a separate copy to each wastes the sender's bandwidth.",
  "Native multicast: the sender sends once to a group address, and routers copy the packet only where paths split. Application-level multicast: because native multicast is often not available, a special node (a reflector, or an MCU in conferencing) receives the stream and resends it to each participant.",
  "Important for audio and video streaming to groups.",
  "Native: copies are made by routers. Application-level: copies are made by a server.");
C("mm", "SDP", "Session Description Protocol",
  "Before a call starts, both sides must know what will be sent: audio or video, which encoding, which addresses and ports.",
  "A text format that describes a media session as lines of 'letter=value' (v=, o=, s=, m=, …). It is a description syntax more than a protocol.",
  "Carried by other protocols, such as SIP or SAP, to describe a session before it is set up.",
  "SDP describes the session. It transports nothing.");
C("mm", "SAP", "Session Announcement Protocol",
  "An Internet radio station wants to let everyone know about its upcoming multicast broadcast.",
  "An announcer regularly sends announcement packets to a well-known multicast address. The announcement contains a session description (SDP).",
  "For advertising multicast sessions and conferences.",
  "SAP announces. SDP is what it announces.");
C("mm", "RTP", "Real-time Transport Protocol",
  "Audio and video go over UDP, which has no sequence numbers and no timing information. The receiver cannot detect loss or play the media at the right moment.",
  "Runs on top of UDP and adds a header to each chunk of media: a sequence number (detect loss and reordering), a timestamp (correct timing and synchronisation), the payload type (which codec) and a source identifier.",
  "The standard carrier for real-time audio and video. It guarantees no quality by itself; it gives the application the information to deal with problems.",
  "RTP = UDP + sequence numbers + timestamps.", { avoid: ["RTCP", "RTSP"] });
C("mm", "RTCP", "Real-time Control Protocol",
  "The sender of a stream has no idea how well it arrives at the receivers.",
  "A companion protocol that runs next to the media stream. Participants regularly send reports: packets sent and lost, jitter, round-trip time.",
  "The sender uses this feedback to adapt its data rate and notice faults. It also helps to synchronise streams and tells who takes part.",
  "RTP carries the media. RTCP reports how it is going.", { avoid: ["RTP", "RTSP"] });
C("mm", "RTSP", "Real-Time Streaming Protocol",
  "A viewer wants to pause a video stream, continue, or jump to another position.",
  "A control protocol between the player and the media server with commands like play, pause and seek. It does not carry the media itself. It resembles HTTP, but it keeps state.",
  "The 'remote control' of streaming. Works together with RTP.",
  "RTSP = remote control. The stream itself goes via RTP.", { avoid: ["RTP", "RTCP"] });
C("mm", "Game network architectures", "P2P, client-server, relay server",
  "A multiplayer game must keep the game state the same for all players. You must decide who talks to whom.",
  "P2P: players connect directly. Low latency and cheap for the studio, but NAT problems, exposed IP addresses, state that is hard to keep consistent, and poor scaling. Client-server: one authoritative server holds the state. Consistent and scalable (MMORPG), but costly, and latency depends on the distance to the server.",
  "Relay server: all players connect to a server that only passes data on. It fixes NAT and privacy problems of P2P, but adds latency and some cost.",
  "P2P: cheap and fast for few players. Server: consistent and scalable.", { x: true });
C("mm", "UDP for games", "",
  "A fast online game needs the newest position of each player right now. An old packet that arrives late is useless.",
  "Games send game data over UDP, often with their own light reliability on top for the few things that must arrive. TCP is used only to set the game up. QUIC is starting to appear.",
  "TCP's retransmissions and in-order delivery cause delay. For games, reliability conflicts with latency.",
  "In games, late is worse than lost.");
C("mm", "Hole punching", "NAT punch-through",
  "Two players both sit behind home routers with NAT, which blocks unexpected incoming packets. They want a direct connection without setting up port forwarding.",
  "Both contact a coordination server. It tells each one the other's public IP and port. Both then send packets to each other at the same time. Each outgoing packet opens a 'hole' in its own NAT, so the other side's packets are let in.",
  "The standard trick for direct P2P connections in games and calls. Works for UDP and TCP.",
  "Both sides send first, so both NATs expect the reply.", { avoid: ["STUN"] });
C("mm", "STUN", "Session Traversal Utilities for NAT",
  "A device behind NAT only knows its private address. To be reached, it must find out what public IP address and port the outside world sees.",
  "The client sends a request to a server on the public Internet. The server answers with the public IP and port it saw the request come from. It can also find out what type of NAT is in the way.",
  "A lightweight helper used before hole punching, in games and in VoIP (Skype used the same technique).",
  "STUN answers: 'What is my public address?'", { avoid: ["Hole punching"] });
