// Questions and official explanations from the two IS quizzes (P2P quiz, MANET quiz).
// o = options, c = index of the correct option, e = the explanation shown in the quiz review.
window.QUIZ_SETS = {
  p2p: {
    title: "P2P quiz",
    story: "Groupe is a new app for voice calls. The team has a working prototype and about a thousand beta testers, and you are their first network engineer. The story loosely follows the real history of Skype."
  },
  tornado: {
    title: "MANET quiz: After the Tornado",
    story: "A tornado has hit several villages. Houses are destroyed, power is out and the mobile base stations are down. Rescue teams, a supply convoy and later firefighters and the army must communicate without any infrastructure."
  },
  forest: {
    title: "MANET quiz: Sensors in the Forest",
    story: "A storm knocked down large areas of forest, and the drying wood could catch fire. A forestry company attaches 300 small battery-powered sensors to trees. Each measures temperature and humidity and reports over a few hops to a base station at the rangers' lodge."
  },
  city: {
    title: "MANET quiz: Networks in the City",
    story: "Ad-hoc networks are not only for disasters. These questions look at phones and wearables that talk directly to each other in everyday situations."
  }
};
window.QUIZ = [
  { s: "p2p",
    q: "The app launch is imminent. You don't have much money, so you can only afford to rent one slow server. There are about a thousand beta testers. The app is built as centralized P2P. The server handles logins and contact lookups. Calls go directly between users. Why is this the right choice for now?",
    o: [
      "A fully decentralized design only works once the network has millions of peers, so it cannot run with a thousand testers",
      "Voice is the heaviest traffic, so keeping it off the server lets one slow server handle everyone, and a central directory is simpler to build than finding users without any server",
      "Centralized P2P scales better than decentralized P2P, because the server's capacity grows with the number of users",
      "Calls go directly between users, so the server is not a single point of failure. If it goes down, users can still log in and call each other"
    ], c: 1,
    e: "Lookups are tiny compared to voice, so one slow server can serve as the directory while calls go directly between users. Building a directory on one server is also far simpler than locating users without any server. The server remains a single point of failure, though: if it goes down, nobody can log in or find a contact. Decentralized designs work at any size; their problem is complexity, not scale. And the server's capacity is fixed, so it does not grow with the number of users." },
  { s: "p2p",
    q: "Clients register with the directory server when they start, and deregister when the user quits Groupe. There are complaints that contacts show as online, but calls to them fail. Most of those unreachable users are people who closed their laptop or lost power a while ago. You want online status to be accurate within a few minutes without overloading your one small server. Which fix would you implement?",
    o: [
      "Clients send a keep-alive message every 60 seconds. The server marks a user offline after 3 missed keep-alive messages.",
      "Clients send a keep-alive every 6 hours. The server marks a user offline after 1 missed message.",
      "Clients send a keep-alive every second. The server marks a user offline after 3 missed messages.",
      "Clients send a \"going offline\" message to the server whenever the operating system shuts down or goes to sleep."
    ], c: 0,
    e: "A peer that crashes, loses power or drops off Wi-Fi never gets to say goodbye, so a \"going offline\" message only fixes clean shutdowns. Entries must expire unless the client keeps proving it is alive. The interval sets the load/accuracy trade-off. Every 6 hours makes the list inaccurate, as a host going offline stays online for another 6 hours. Every second sends a lot of messages. Once a minute keeps status accurate within about 3 minutes at a load the server can handle." },
  { s: "p2p",
    q: "Your server crashes. Thousands of clients are still running, but are unable to log in or find a contact during the outage. The user base is growing fast, but renting another server for redundancy is still too expensive. You decide to spread the directory over the peers themselves. What is the best reason for this choice?",
    o: [
      "A fail-over pair of servers cannot remove the single point of failure, because each client can only be configured with one server address",
      "Spreading the directory over the peers makes lookups faster, because answers come from a nearby peer instead of a distant server",
      "Spreading the directory over the peers makes Groupe easier to manage, because the team no longer has to maintain any machine",
      "A fail-over pair removes the single point of failure, but every lookup still goes through your servers, so capacity grows only if you buy more. Spread over the peers, capacity grows with every user"
    ], c: 3,
    e: "A fail-over server would solve the outage, and clients can be configured with several server addresses. It would not solve the cost. Every lookup still goes through your servers, so a growing user base means increasing their capacity. With the directory on the peers, every new user also adds lookup capacity. The price is complexity, not speed or easier management. Lookups now take several hops between peers, so they are usually slower than asking one server, and keeping many peers in many places working is harder than maintaining one machine." },
  { s: "p2p",
    q: "You make the peers form a random mesh, each with about 10 neighbours. A search for a user is flooded to all neighbours who forward it to theirs (up to a hop limit). Roughly three million peers are online. Which statement is true about this design?",
    o: [
      "With 10 neighbours and a hop limit of 7, a search can reach 10^7 peers, so the target is guaranteed to be found",
      "Lowering every peer's neighbour count to 2 cuts the traffic per search while keeping the same chance of finding the target",
      "Raising the hop limit makes it more likely that the target user is found, but the number of messages per search grows roughly exponentially with each extra hop",
      "Once the target is found, the call travels along the same chain of peers the search took, so a higher hop limit also makes calls slower"
    ], c: 2,
    e: "Each extra hop multiplies the number of forwarded messages by roughly the number of neighbours. The 10^7 estimate assumes every message reaches a new peer, but neighbourhoods in a random mesh overlap, so many messages arrive at peers that already saw the search. To guarantee completeness on an unstructured overlay, you still have to search the whole network. With only 2 neighbours the mesh turns into long chains, its diameter grows, and the same hop limit reaches far fewer peers. The search path is only used to find the target, the call then goes directly between the peers." },
  { s: "p2p",
    q: "A way to reduce lookup cost is being implemented. Each username is hashed into a key, and the peer whose ID is closest to that key stores the user's current address. To find someone, you hash their username and pass the request from peer to peer, each time to a peer whose ID is closer to the key, until it reaches the peer responsible for it. Which statement correctly describes this design?",
    o: [
      "Lookups have a bounded cost, but the peers responsible for very popular users effectively become central servers",
      "Lookups have a bounded cost, because every key has one responsible peer, and nothing needs to happen when peers join or leave",
      "Lookups have a bounded cost, but when peers join or leave, keys must be exchanged and routing info updated",
      "Lookups have no bounded cost, because routing towards the responsible peer is just a more targeted form of flooding"
    ], c: 2,
    e: "This is a structured overlay (a DHT). Mapping each key to a specific peer is what makes the lookup cost predictable, and it is not flooding. Each step moves deterministically closer to the key. The price is maintenance. When a peer leaves, the keys it held must move to another peer, and routing tables must be repaired. A popular key can create a hotspot, but its peer is one of many, each responsible for some keys, not a central server for the whole system." },
  { s: "p2p",
    q: "You get rid of the directory server. How should a freshly installed client find its first neighbour? Three million peers are online, a typical peer stays online for about an hour. A new app version is shipped every three months. Most users are on home connections whose IP changes every few days.",
    o: [
      "The installer contains addresses of 1000 ordinary peers that were online when the release was built, the client tries them until one answers and learns new neighbours from them",
      "The installer contains the addresses of all peers known when the release was built",
      "The installer contains addresses of a few nodes run by Groupe that are always online, the client learns new neighbours from them",
      "The client broadcasts a discovery message on its local network and joins through any Groupe peer that answers"
    ], c: 2,
    e: "Ordinary peers appear and disappear and often change IPs. A list built at release time won't contain many accurate entries after a few weeks. A full list is both huge and just as inaccurate. A local broadcast only finds peers on the same LAN, which a home user rarely has. A few well-known, always-online nodes are the right solution. Once a client knows one peer, they are able to learn about other peers using member propagation and a cache of recently seen peers. These nodes are only needed for joining, not for lookups, so they don't become a bottleneck like the old directory." },
  { s: "p2p",
    q: "Statistics show that peers differ greatly in capability. Some have public IP addresses, fast links and weeks of uptime (e.g. university desktops), others have a slow connection and are up only for an hour a day. The weak peers keep dropping out of the DHT and their routing state has to be constantly repaired. To solve this, you choose to implement a tiered overlay. Well-connected peers become super-peers that run the DHT. Every other peer attaches to one super-peer and stops forwarding other peers' messages. What does this change?",
    o: [
      "Weak peers no longer disturb routing, because they hold no routing state. But they must keep a connection to every super-peer so that lookups can reach them",
      "Weak peers no longer disturb routing, because they hold no routing state. The system has to re-attach leaf peers whenever their super-peer leaves",
      "Lookups now always take exactly one hop, because every super-peer knows where every user is",
      "Weak peers still hold part of the DHT, but they copy it to their super-peer, so their departure doesn't cost anything"
    ], c: 1,
    e: "Leaf peers keep no part of the DHT and forward nothing, so they can come and go without the routing having to be repaired. Each leaf peer needs only one link, to its super-peer. Connecting to every super-peer would bring back the load the redesign removes. The super-peers still form a DHT among themselves, so a lookup can take several hops between them. The new responsibility is recovery. When a super-peer leaves, all its leaf peers are orphaned and must find a new one." },
  { s: "p2p",
    q: "Peers connect to random super-peers. This sometimes results in slow lookups. What is the best way to choose a super-peer?",
    o: [
      "Prefer the super-peer with the lowest measured round-trip time",
      "Prefer the super-peer that is the fewest overlay hops away",
      "Prefer the super-peer with the most leaf peers attached, since it knows about the most users"
    ], c: 0,
    e: "The overlay is a virtual network. One overlay hop can cross the whole planet, so a super-peer one hop away can still be on another continent. A super-peer with many leaf peers is more loaded, and it can be just as far away. Using round-trip time as the deciding metric keeps the overlay roughly aligned with the underlying network." },
  { s: "p2p",
    q: "An OS vendor releases a security update. Within one hour, a large portion of peers installs it and reboots. This includes about half of the super-peers on the network. Leaf peers try to connect to the remaining super-peers at once. All super-peers crash and Groupe is down for two days. What is the best explanation of this failure?",
    o: [
      "Leaf peers only remembered their own super-peer, so they could not find a new one. It was a peer-discovery bug rather than an architectural weakness",
      "The super-peers ran on users' computers that share failure causes, so one event removed many at once, and the reconnecting leaf peers overloaded the survivors",
      "The mass reboot split the overlay into two parts that could not reach each other, so lookups failed across the split",
      "Groupe had promoted too few super-peers. If the requirements to become a super-peer were lower, the network would have many more super-peers and the network would have absorbed the reboot"
    ], c: 1,
    e: "P2P redundancy assumes peers fail independently. The update would still reboot a large percentage of super-peers, even if there were more of them. Also, making super-peers out of weaker peers could also add to the issue. The leaf peers did find the remaining super-peers, the problem was that all of them did so at once. The overlay never split. The survivors collapsed under the load, and each collapse pushed more leaf peers onto the rest, cascading into more collapses." },
  { s: "p2p",
    q: "A large company buys Groupe. It owns data centers all over the globe. There is talk about moving super-peers onto dedicated servers in the company's data centers. Calls would still go directly between users. What would this approach trade?",
    o: [
      "Gains reliability and manageability, and costs money for server capacity, the top tier is centralized under a single operator",
      "Gains reliability and manageability at no real extra cost, because the company already owns the data centers, Groupe stays decentralized because calls still go directly between users"
    ], c: 0,
    e: "Hosting super-peers turns one tier into client-server. Data-center capacity is not free. Also capacity no longer grows on its own as users join. The reliability and manageability gains are real, but the top tier now has one operator, which is what makes it centralized, even though calls still flow directly between users." },
  { s: "p2p",
    q: "Most users move to smartphones. The app keeps getting suspended in the background and the IP changes whenever the phone switches between WiFi and mobile data. Users expect that messages sent to them while they were offline arrive when they turn the app back on, and their chat history to appear on all their devices. You still want to keep your server bandwidth costs low. How should you handle communication now?",
    o: [
      "Run messaging, offline delivery and history sync on servers. Keep live call audio peer-to-peer when both devices are online and can connect directly.",
      "Keep messaging peer-to-peer. The sender's phone stores undelivered messages and retries until the recipient's phone is online. History sync done by servers.",
      "Keep messaging peer-to-peer. Phones stay connected to the overlay in the background so they never miss a message.",
      "Run messaging, offline delivery, history sync and all call audio through servers, since phones are too unreliable to act as peers at all."
    ], c: 0,
    e: "P2P delivery needs both peers online at the same time, and phones often suspend apps to conserve battery and keep changing IPs. Storing messages on the sender's phone fails when the sender goes offline too. Servers are always on, so they can hold messages and sync history. During a live call, both devices are online, so P2P delivery can be used. Sending the audio directly saves the server's bandwidth." },

  { s: "tornado",
    q: "About 40 rescuers search the ruins on foot, each with a battery-powered handheld radio that also forwards messages for the others. Most of the time the radios are silent. When a team finds someone, it sends a short burst of messages to the coordinator and nearby teams. The batteries must last a 12-hour shift, and a delay of a second or two before the first message of a burst is received is acceptable. Which routing approach fits this network best?",
    o: [
      "Proactive routing, because topology updates are only small control packets, so keeping routes to every rescuer ready costs the radios almost no energy",
      "Proactive routing, because a route to every rescuer is always ready, so messages can be sent immediately",
      "Reactive routing, because routes are only discovered when a team has something to send, so the radios spend almost nothing on routing while they are silent",
      "Reactive routing, because a route between two rescuers is discovered once at the start of the shift and then stays valid"
    ], c: 2,
    e: "Traffic is rare and bursty, and a short delay before the first message is acceptable, so it is best to only discover routes when there is something to send to conserve the batteries during the long silent periods. Proactive routing exchanges topology information periodically even while no data is being sent. Each update is small, but the cost is being paid constantly. In this scenario, trading a second of delay for longer battery life is the right choice. Rescuers on foot keep moving, so routes break and must be discovered again. A route found at the start of the shift does not stay valid." },
  { s: "tornado",
    q: "Two teams search on opposite sides of a collapsed school. Both can reach the coordinator's radio, which stands in front of the school, but the building blocks the signal between the two teams. When both teams report at the same time, their messages collide at the coordinator and are lost. The radios have only a single radio channel. Which mechanism prevents these collisions?",
    o: [
      "Each radio listens to the channel for longer before transmitting, so it waits until the other team's transmission has finished",
      "The coordinator answers the sender's RTS with a CTS stating how long the transmission will take, the other team hears the CTS and stays silent",
      "The sender sends an RTS stating how long the transmission will take, the other team hears the RTS and stays silent for that time",
      "The coordinator turns on a busy tone while it is receiving, and the other team waits until the tone stops"
    ], c: 1,
    e: "This is the hidden terminal problem. The coordinator's CTS carries the duration of the transmission, and the other team, which is within the coordinator's range, overhears it and stays silent for that time. The two teams cannot hear each other, so listening longer before sending always shows a free channel. For the same reason the other team never hears the sender's RTS, only the coordinator's CTS reaches it. A busy tone would silence the other team, but it needs a separate signalling channel, and these radios have only one." },
  { s: "tornado",
    q: "A convoy of 15 trucks brings water and generators along a road partly blocked by fallen trees. Truckers use the radio to communicate constantly. It is also used to communicate any emergency that might come up, so the communication needs to be low latency. The radios are powered by the trucks' engines and can only reach the trucks near them. Hills and curves make radio links between trucks appear and disappear about once a minute. Which routing approach fits the convoy best?",
    o: [
      "Proactive routing, because routes to every truck are kept ready, radios run on engine power so they can afford the overhead",
      "Proactive routing, because it produces less control traffic than reactive routing when the nodes appear and disappear repeatedly",
      "Reactive routing, because with constant traffic each route is discovered once and then reused, so after the first discovery it is as fast as proactive routing",
      "Reactive routing, because links appear and disappear, and reactive routing always finds a fresh route when one is needed, so it copes with mobility better than proactive routing"
    ], c: 0,
    e: "The convoy needs low latency communication, and proactive protocols keep routes ready, so messages don't have to wait for route discovery. The high control overhead is affordable here. The network is small, there is constant traffic anyway, and the radios run on engine power. Proactive routing does not produce less control traffic than reactive routing. A reactive route can be reused only until a link breaks, and in this situation, links change often. Each break means a new discovery, leading to latency. Reactive routing does not cope better with mobility. Every broken route has to be discovered again, so its performance degrades as nodes move more." },
  { s: "tornado",
    q: "Two days after the tornado, firefighters, the army and volunteers join the rescuers' network, which grows to about 400 radios spread over several villages. The routing protocol is flat: every radio runs the same algorithm. Its control traffic now takes up most of the channel, and messages are delayed. Teams must still be able to reach the coordination centre at the far end of the area. Several command vehicles with large batteries and stronger antennas are parked across the area. What change do you make?",
    o: [
      "Limit how far routing control messages are flooded to a few hops around their sender, so they no longer cross the whole area",
      "Keep the flat protocol, but let every radio keep a ready route to every other radio, so that routes never have to be searched for",
      "Introduce a hierarchy in which handheld radios take on extra routing work for the radios around them, since they are where most messages start",
      "Introduce a hierarchy in which the command vehicles take on extra routing work for the radios around them"
    ], c: 3,
    e: "In a flat protocol the routing overhead grows fast with the number of nodes. Hierarchical protocols give some nodes added responsibilities and scale better with network size. The extra work should go to the nodes that can afford it. Command vehicles with large batteries and strong antennas are the right choice here. Limiting floods to a few hops cuts the overhead, but teams could no longer find a route to the coordination centre at the far end. Keeping a ready route to each of the 400 radios requires a periodic exchange of topology information, which makes the overhead larger, not smaller." },

  { s: "forest",
    q: "Each sensor in the forest sends a short report every 10 minutes. The batteries should last two years, but with the current MAC protocol (plain MACA) they would run out within a few weeks. Measurements show that almost all the energy is used by the radio, although each sensor transmits for only a few milliseconds every 10 minutes. How do you fix it?",
    o: [
      "Use S-MAC, so neighbouring sensors agree on a common listen/sleep schedule, the radios can sleep most of the time and wake up together to exchange reports",
      "Use S-MAC-style sleeping, but let each sensor pick its own random schedule and keep it to itself, so that no SYNC packets are needed",
      "Implement PCM, so each sensor computes the lowest transmission power its neighbour can still decode and sends its reports at that power"
    ], c: 0,
    e: "A sensor transmits only a few milliseconds every 10 minutes, so the energy goes to idle listening. The receiver is on all the time, waiting for packets that rarely come. S-MAC switches the radios off and lets neighbours wake up at the same time, sharing their schedules in SYNC packets. With private random schedules, neighbours would rarely be awake together, so reports could not be passed on. PCM lowers the transmission power, but transmitting takes a tiny fraction of the radio's time, and it does nothing about listening." },
  { s: "forest",
    q: "The forest sensors are cheap off-the-shelf nodes with no unique address programmed in. The company wants to avoid having to assign addresses. The rangers at the base station only want reports that indicate a fire risk (high temperature, low humidity). How should the reports be forwarded?",
    o: [
      "Data-centric forwarding, the base station declares interest in fire-risk reports, and sensors forward such reports towards whoever asked for them",
      "Data-centric forwarding, because forwarding by content costs less than address-based routing for every message, including a single isolated report",
      "Address-based reactive routing, because sensors discover a route to the base station only when they have a fire-risk report, which saves energy",
      "Address-based proactive routing, because the sensors do not move, so the routing tables rarely change and keeping them up to date is cheap"
    ], c: 0,
    e: "Data-centric forwarding sends messages by their content towards the sinks that asked for that type, so it works without node addresses. Both address-based options need a network-wide unique address for every node, which these sensors don't have and the company does not want to assign. Data-centric forwarding is not cheaper for every message. Its overhead is higher for a single transmission. Its advantages are that no addresses are needed and self-management is simpler." },
  { s: "forest",
    q: "After a year, the forest sensors around the base station start running out of battery, cutting off the rest of the network, even though most sensors still have over 70 % of their battery left. All reports travel along the paths that use the least transmission energy, so the same few sensors near the base station relay almost everything. Other sensors at a similar distance from the base station have almost full batteries. Which change keeps the network running longest?",
    o: [
      "Keep choosing the path with the least transmission energy, but recompute the paths every hour so that they reflect the current state of the network",
      "Use geographic routing, so that each sensor forwards reports to its neighbour closest to the base station",
      "Prefer paths through sensors with more remaining battery, even if such a path uses a little more transmission energy",
      "Switch to proactive routing, so that all paths to the base station are known in advance and no energy is spent on discovering them"
    ], c: 2,
    e: "What matters is the lifetime of the network as a whole. Preferring sensors with more energy left spreads the relaying over all sensors near the base station. The sensors don't move, so recomputing the least-energy paths every hour finds the same paths again. Geographic routing also always picks the same neighbours closest to the base station. Proactive routing saves the discovery floods but adds periodic overhead, and it does not change which sensors carry the traffic." },

  { s: "city",
    q: "30,000 visitors of a music festival overload the mobile network, so the festival app connects phones directly into a MANET. To let people find each other, the developers use a P2P overlay on top of the underlying MANET radio network, but they only reuse the same overlay mechanisms from their existing PC app. Each phone picks 5 random phones from the member list as its overlay neighbours, and a lookup passes through a few overlay hops. Lookups do succeed, but they are slow and drain batteries quickly, even when the users are standing close to each other. What is the most likely cause?",
    o: [
      "Each overlay hop is one radio hop, but with only 5 neighbours per phone the overlay has a large diameter, so lookups need many hops",
      "Random overlay neighbours are often far apart on the festival grounds, so an overlay neighbour can be several radio hops away",
      "The overlay replaces MANET routing, so phones can only reach overlay neighbours within their radio range and must retry the other lookups",
      "Each overlay hop is one radio hop, but every overlay message is also received by all other phones in range, which wastes their batteries"
    ], c: 1,
    e: "Neighbours in the overlay are not necessarily neighbours in the radio network. A random overlay neighbour may be anywhere on the festival grounds, so the MANET routing relays every overlay message over several radio hops. A lookup of a few overlay hops costs many radio transmissions. Both options that count one overlay hop as one radio hop make exactly this mistake. The overlay runs on top of MANET routing, not instead of it, so distant overlay neighbours remain reachable." },
  { s: "city",
    q: "In a hospital ward, patients wear sensors that send heart rate and oxygen levels to a hub at their bedside, about a metre away. Dozens of wearables and hubs share the channel, and the wearables' tiny batteries must last a week. The MAC protocol is PCM. RTS and CTS are sent at full power, data and acknowledgements at the lowest power the receiver can still decode. A developer suggests also sending RTS and CTS at that lower power, to save even more energy. Why does PCM keep RTS and CTS at full power?",
    o: [
      "So that every nearby device that could interfere with the exchange hears the handshake and stays silent for the announced duration",
      "So that the handshake takes less time, which shortens how long the channel is reserved and leaves more time for other devices",
      "So that the handshake also synchronizes the sleep schedules of nearby devices, which then wake up at the same time"
    ], c: 0,
    e: "RTS and CTS tell nearby devices how long the exchange will take, so that they stay silent. Devices further away, e.g. ones that are hidden from the wearable but close enough to disturb the hub, would not hear the handshake and could start transmitting during the exchange. The resulting collisions and retransmissions would cost more energy than was saved. Sleep schedules are synchronized by S-MAC's SYNC packets, not by the RTS/CTS handshake. Transmission power does not change how long the handshake takes." }
];
