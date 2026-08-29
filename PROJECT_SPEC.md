You are a senior full-stack web game engineer, 3D interaction engineer, multiplayer game architect, and DevOps engineer.

I want you to help me build a production-quality web-based multiplayer PvP 3D Rubik's Cube game called:

                    RUBIK'S BATTLEFIELD

Tagline:
"Same scramble. One winner."

The game should feel like physically solving a real Rubik's Cube, but inside a browser.

The primary goal is to build a playable MVP that can eventually be deployed publicly with a professional frontend + backend deployment architecture.

Do NOT build this as a simple demo or static UI mockup.

Build the actual playable game.

==================================================
1. GAME CONCEPT
==================================================

Rubik's Battlefield is a real-time 1v1 multiplayer Rubik's Cube solving game.

Core gameplay:

1. Player opens the website.
2. No account or signup is required.
3. Player chooses "Create Game".
4. Player selects a cube size.
5. A temporary game room is created.
6. The player receives a room code and shareable invite link.
7. Friend opens the invite link or enters the room code.
8. Both players enter the same battle lobby.
9. Server generates ONE scramble.
10. Both players receive the exact same scramble.
11. Both cubes start from the same state.
12. Countdown begins:
       3
       2
       1
       GO!
13. Both players solve their own cube simultaneously.
14. The cube must be manipulated through intuitive 3D gestures.
15. The first player who legitimately solves the cube wins.
16. The server validates the result.
17. Both players see the final result.
18. Players can choose "Rematch".

The game should be extremely easy to understand:

Create room → Invite friend → Start → Solve → Win.

Do not add authentication in the MVP.

==================================================
2. CORE DESIGN PRINCIPLE
==================================================

The most important requirement:

THE GAME MUST FEEL LIKE SOLVING A REAL RUBIK'S CUBE.

This is NOT supposed to feel like clicking buttons labeled:

U
D
L
R
F
B

The primary interaction must be visual and gesture-based.

The player should be able to:

- see the entire cube in 3D
- rotate the camera around the cube
- select a cube layer/face
- swipe in a direction
- rotate that layer naturally by 90 degrees
- continue rotating layers rapidly
- visually understand which layer is being rotated

The interaction should resemble manipulating a physical Rubik's Cube.

==================================================
3. 3D CUBE EXPERIENCE
==================================================

Use a real 3D Rubik's Cube.

Recommended technology:

Frontend:
- React
- TypeScript
- Three.js
- React Three Fiber
- @react-three/drei

Do not use a fake 2D cube.

The cube must consist of individual cubies/stickers so that individual layers can rotate.

For a 3x3 cube:

- 26 visible cubies
- proper center pieces
- edge pieces
- corner pieces
- correct face colors
- physically convincing rotation animations

The architecture should support:

- 2x2
- 3x3
- potentially 4x4 later

The MVP should prioritize a polished 3x3 implementation.

==================================================
4. CAMERA / 3D INTERACTION
==================================================

The player must be able to inspect the complete cube.

Desktop:

- mouse drag → orbit camera
- mouse wheel → zoom
- optional right mouse drag → camera orbit
- smooth camera movement

Mobile:

- one finger interacting with cube → manipulate cube layer
- two finger gesture → orbit camera
- pinch → zoom

Avoid interaction conflicts.

The user should NOT accidentally rotate the camera when they intended to rotate a cube layer.

Design a clear gesture priority system.

Example:

If the user's finger starts on a cube face:

    determine selected cubie/face

Then:

    determine swipe direction

Then:

    determine which cube layer should rotate

Then:

    animate that layer 90 degrees

If the gesture begins outside the cube:

    allow camera interaction.

==================================================
5. REAL CUBE-LIKE LAYER ROTATION
==================================================

The player should be able to:

1. tap/select a visible cube face
2. drag/swipe
3. determine swipe direction
4. determine the appropriate layer
5. rotate that layer exactly 90 degrees
6. animate the rotation smoothly
7. update the internal cube state

Example:

User selects the front-right area of the cube.

User swipes upward.

The corresponding layer should rotate naturally.

Do NOT simply rotate the whole cube.

Only the appropriate layer should rotate.

The animation should feel physical:

- smooth
- responsive
- approximately 150–250ms for normal moves
- no snapping before the animation begins
- no visual teleportation
- no broken cubie orientation

Make interaction responsive enough for speed solving.

==================================================
6. CUBE ENGINE
==================================================

Create a separate reusable Cube Engine.

Do not put cube logic directly inside React UI components.

Suggested architecture:

CubeEngine
    |
    ├── CubeState
    ├── Move
    ├── ScrambleGenerator
    ├── MoveApplier
    ├── SolvedChecker
    ├── MoveHistory
    └── Validation

Represent the logical cube separately from the Three.js visual representation.

Example conceptual move representation:

U
U'
U2
D
D'
D2
L
L'
L2
R
R'
R2
F
F'
F2
B
B'
B2

But the user should normally generate these moves through gestures.

The cube engine must support:

- applying moves
- inverse moves
- move history
- scramble generation
- solved-state detection
- state serialization
- deterministic scrambling
- validation

==================================================
7. SCRAMBLE SYSTEM
==================================================

The server must generate the scramble.

Never let Player A generate a scramble and simply send it as trusted client data.

A battle should have something conceptually like:

battleId
cubeSize
scrambleSeed
scrambleMoves
initialCubeState

Both clients must receive the exact same starting state.

The scramble must be:

- random
- valid
- sufficiently mixed
- reproducible from a seed
- free from immediate redundant moves where appropriate

Example:

R U' F2 L D B' R2 ...

The server should be able to reconstruct the initial state.

==================================================
8. MULTIPLAYER ARCHITECTURE
==================================================

Use:

Frontend:
React + TypeScript + React Three Fiber + Three.js

Backend:
Node.js + TypeScript

Real-time communication:
WebSockets or Socket.IO

For the MVP, Socket.IO is acceptable if it simplifies reliable room management.

Architecture:

                    INTERNET
                       |
                Load Balancer
                       |
                 Node Backend
                       |
              WebSocket Server
                 /         \
                /           \
        Player A Browser   Player B Browser
              |                  |
          Cube Engine         Cube Engine
              |                  |
          Three.js             Three.js

The server manages:

- room creation
- room joining
- player presence
- ready state
- game start
- scramble
- countdown
- game timer
- move validation
- solved validation
- winner selection
- disconnect handling
- rematch

==================================================
9. SERVER AUTHORITATIVE DESIGN
==================================================

Do NOT trust the client.

The browser should never be able to simply send:

    "I won."

The client may send moves:

    MOVE("R")

The server maintains an authoritative logical cube state for each player.

When a player performs:

    R

the server:

1. validates the move
2. applies the move to that player's authoritative cube state
3. checks whether the cube is solved
4. determines whether the move occurred during the valid game state
5. broadcasts the relevant result

The client should still update its cube immediately for responsiveness.

However, the server remains authoritative.

Use sequence numbers / move numbers where appropriate.

Example:

Player sends:

{
    type: "MOVE",
    move: "R",
    sequence: 31
}

Server verifies:

- player belongs to room
- game is active
- move is valid
- sequence is valid
- player has not already finished

Then applies the move.

==================================================
10. ANTI-CHEAT REQUIREMENTS
==================================================

The MVP does NOT need an advanced anti-cheat system.

But the architecture must not make cheating trivial.

Rules:

1. Never trust client-reported solve time.
2. Never trust client-reported cube state.
3. Never trust client-reported winner.
4. Never allow the client to send arbitrary cube states.
5. Server should maintain authoritative logical cube state.
6. Server should validate every move.
7. Server should reject invalid moves.
8. Server should reject moves before GO.
9. Server should reject moves after the player has finished.
10. Server should reject impossible move sequences.
11. Server should use server-side timestamps for battle timing.
12. Prevent duplicate/replayed move packets using sequence numbers.
13. Prevent players from joining a room after the battle has started.
14. Prevent more than two players from joining a 1v1 room.
15. Prevent changing cube size after the room is created.
16. Prevent changing the scramble after the battle begins.

Do NOT attempt invasive client surveillance.

The goal is to make cheating through normal API manipulation difficult while keeping the architecture clean.

==================================================
11. GAME STATE MACHINE
==================================================

Implement an explicit game state machine.

Possible states:

WAITING
    ↓
READY
    ↓
COUNTDOWN
    ↓
PLAYING
    ↓
PLAYER_FINISHED
    ↓
GAME_OVER

Also support:

DISCONNECTED
CANCELLED
REMATCH

Never rely on arbitrary boolean combinations such as:

isStarted
isFinished
isWaiting
isPlaying

when a proper state machine can be used.

==================================================
12. BATTLE TIMING
==================================================

Timing must be server-authoritative.

Example:

COUNTDOWN:

3
2
1
GO

At GO:

server records:

startedAt = server timestamp

The displayed timer can run locally on each browser for smooth UI.

However, the final time must be calculated from server timestamps.

Do not trust:

Date.now()

from the client as the official result.

Conceptually:

solveTime =
serverFinishedAt - serverStartedAt

This prevents simple client-side timer manipulation.

==================================================
13. WIN CONDITIONS
==================================================

A player wins when:

1. game is PLAYING
2. player has submitted a valid move
3. server applies the move
4. server determines that the player's authoritative cube is solved

The server records:

winner
finishedAt
solveTime
moveCount

If both players somehow finish extremely close together, use the server's authoritative event ordering/timestamp to determine the winner.

Never determine the winner from UI rendering time.

==================================================
14. OPPONENT INFORMATION
==================================================

The game should create competitive pressure.

Show:

Opponent name / temporary nickname
Opponent status
Opponent solve progress
Opponent move count if appropriate
Opponent timer

However:

DO NOT expose the opponent's exact cube state unless there is a deliberate game mode for it.

The MVP can show something like:

OPPONENT

Solving...

Moves: 27

Time: 01:14.32

Optional:

"Opponent is close!"

Avoid revealing enough information to make the opponent's solution trivial to copy.

==================================================
15. PLAYER IDENTITY
==================================================

No signup.

When entering a room:

Generate a temporary player ID.

Allow the player to optionally enter a temporary display name.

Example:

Player 1:
"SpeedCube"

Player 2:
"CubeMaster"

No account should be created.

The temporary identity exists only for the room/session.

==================================================
16. ROOM SYSTEM
==================================================

Room IDs should be short and human friendly.

Example:

RBF-7K29

or

CUBE-82QX

Requirements:

- difficult enough to guess
- easy enough to type
- case insensitive
- short
- expire after inactivity
- maximum 2 players

Invite link:

/join/<roomId>

Room lifecycle:

CREATE
JOIN
WAIT
READY
START
PLAY
FINISH
REMATCH
EXPIRE

Rooms should automatically be removed after a timeout.

==================================================
17. REMATCH
==================================================

After a match:

       YOU WIN 🏆

       01:24.37

       [ REMATCH ]

       [ LEAVE ]

If both players choose REMATCH:

- create a new battle
- generate a new scramble
- keep players in the same room
- start another countdown

Do not reuse the previous scramble.

==================================================
18. MOBILE-FIRST DESIGN
==================================================

This is extremely important.

The game must work well on:

- desktop
- laptop
- Android phones
- iPhones
- tablets

The 3D cube should remain the main focus.

Mobile layout:

--------------------------------
 RUBIK'S BATTLEFIELD

 You        01:24        Opponent

          [ 3D CUBE ]

       large interaction area

 Moves: 31

 Opponent: Solving...

--------------------------------

Do not simply shrink the desktop UI.

Create a proper mobile layout.

Touch interaction must be a first-class feature.

Target smooth performance on mid-range mobile devices.

==================================================
19. PERFORMANCE
==================================================

Optimize aggressively but intelligently.

Requirements:

- target 60 FPS where hardware allows
- avoid unnecessary React re-renders
- keep Three.js objects stable
- reuse geometries/materials
- avoid creating objects during every pointer event
- avoid unnecessary allocations during cube moves
- keep logical cube state separate from rendering state
- batch or minimize WebSocket messages
- send moves rather than continuously sending transforms
- avoid sending the full cube state after every move
- interpolate UI values locally where possible
- clean up disconnected rooms
- avoid memory leaks
- handle mobile GPU limitations

The network should NOT transmit:

"x = 1.239
y = 0.882
rotation = ..."

every frame.

Transmit semantic game events:

MOVE
READY
START
FINISH
etc.

==================================================
20. NETWORK OPTIMIZATION
==================================================

A cube move is a tiny event.

Example:

{
    type: "MOVE",
    sequence: 31,
    move: "R"
}

Do not synchronize the 3D animation itself over the network.

Each client performs the same visual animation locally.

The server synchronizes game state/events.

This should make the game playable even with moderate latency.

Consider:

- WebSocket heartbeat
- reconnect handling
- sequence numbers
- acknowledgements where useful
- server-side room state
- rate limiting
- invalid message rejection

==================================================
21. DISCONNECT HANDLING
==================================================

Handle:

- player closes browser
- network temporarily disconnects
- player refreshes
- phone loses network
- player backgrounds the mobile browser

Define reasonable rules.

For example:

During lobby:
    allow reconnection.

During battle:
    temporarily mark player disconnected.

If they reconnect within a short grace period:
    restore the session.

Otherwise:

    opponent wins by disconnect.

Do not immediately declare victory on a tiny network interruption.

==================================================
22. SECURITY
==================================================

Implement basic production security.

Backend:

- validate all incoming data
- rate-limit room creation
- rate-limit move messages
- validate room IDs
- validate player IDs
- validate move notation
- limit message sizes
- reject unknown message types
- prevent room enumeration where practical
- never expose server internals
- handle malformed WebSocket messages
- configure CORS properly
- use environment variables for secrets
- do not commit secrets
- do not trust client timestamps
- do not trust client game state

Do not over-engineer authentication because the MVP intentionally has no accounts.

==================================================
23. GAME ENGINE RULES
==================================================

The Cube Engine should have strict rules.

A valid move is one of:

U U' U2
D D' D2
L L' L2
R R' R2
F F' F2
B B' B2

The visual gesture system translates:

gesture → logical move

Example:

Swipe upward on selected face
        ↓
Gesture resolver
        ↓
R'
        ↓
Cube Engine
        ↓
logical cube state
        ↓
3D animation

The Cube Engine should never depend on React.

It should be testable independently.

Write unit tests for:

- solved cube
- each basic move
- inverse moves
- double moves
- scramble application
- move sequences
- solved detection
- serialization/deserialization

Critical invariant:

Applying a move and then its inverse must restore the previous cube state.

Example:

R + R' = original state

U + U' = original state

F2 + F2 = original state

==================================================
24. GESTURE RESOLUTION
==================================================

This is one of the hardest parts of the project.

Design a robust gesture system.

Inputs:

pointer/touch start
pointer/touch movement
pointer/touch end

At pointer down:

- raycast into the cube
- determine intersected cubie
- determine intersected face
- store 3D hit point
- determine face normal
- store camera orientation

During movement:

- calculate movement vector
- determine whether gesture exceeds threshold
- determine dominant swipe direction
- map screen-space movement to cube-space direction
- determine the affected layer
- determine clockwise/counter-clockwise direction

At release:

- commit exactly one move
- animate to exactly 90°
- update cube state

Avoid requiring pixel-perfect swipes.

The system should tolerate slightly diagonal gestures.

==================================================
25. CUBE CAMERA UX
==================================================

The player should always understand:

"What part of the cube am I manipulating?"

Consider:

- subtle face highlighting
- selected layer preview
- swipe direction indicator
- temporary ghost rotation
- subtle hover effect on desktop

Do not overload the interface.

The cube should remain visually clean.

==================================================
26. VISUAL DESIGN
==================================================

Style:

Modern
Competitive
Premium
Minimal
Fast

Avoid:

- childish UI
- excessive gradients
- clutter
- unnecessary dashboards
- generic admin-panel appearance

Think:

competitive puzzle game + modern web app.

Use strong typography and clear hierarchy.

The cube itself should be the visual hero.

Suggested screens:

1. Landing Page
2. Create Game
3. Join Game
4. Lobby
5. Battle
6. Result
7. Rematch

==================================================
27. AUDIO / FEEDBACK
==================================================

Optional but recommended:

- cube rotation sound
- countdown beep
- GO sound
- subtle move feedback
- victory sound
- defeat sound

Audio must have a mute option.

Do not make sound mandatory.

On mobile, respect browser autoplay restrictions.

==================================================
28. ACCESSIBILITY
==================================================

Include:

- keyboard navigation for menus
- visible focus states
- sufficient contrast
- buttons with accessible labels
- reduced-motion preference
- mute controls

The 3D cube interaction itself can remain primarily visual/gesture-based, but surrounding UI must remain accessible.

==================================================
29. RESPONSIVE BREAKPOINTS
==================================================

Design intentionally for:

Mobile:
~360px and above

Tablet:
~768px and above

Desktop:
~1024px and above

Large desktop:
~1440px and above

The cube should scale dynamically.

Do not allow the cube to become unusably small.

==================================================
30. PROJECT STRUCTURE
==================================================

Use a clean monorepo or clearly separated frontend/backend structure.

Example:

rubiks-battlefield/

    apps/
        web/
        server/

    packages/
        cube-engine/
        shared/

    package.json
    README.md

Potential shared package:

@rubiks-battlefield/cube-engine

Shared types:

BattleState
Player
Room
Move
GameEvent

Do not duplicate types unnecessarily between frontend and backend.

==================================================
31. DATABASE
==================================================

Do NOT introduce a database just because this is a multiplayer game.

MVP should work without persistent user accounts.

Temporary room state can live in server memory initially.

However, design the code so a future Redis adapter can be introduced.

Potential future architecture:

Node.js
   |
Redis
   |
Socket.IO

Do not add Redis until it is actually needed.

==================================================
32. DEPLOYMENT REQUIREMENTS
==================================================

The project MUST be deployable.

Do not build something that only works on localhost.

The final project should support:

Frontend deployment
+
Backend deployment
+
WebSocket connections
+
HTTPS
+
Environment variables

Use environment variables for:

FRONTEND_URL
BACKEND_URL
PORT
etc.

The frontend must be configurable to connect to the production backend.

Avoid hardcoding:

localhost
127.0.0.1
development-only URLs

Production deployment should support secure WebSocket connections:

wss://

instead of:

ws://

where applicable.

==================================================
33. DEPLOYMENT ARCHITECTURE
==================================================

Keep deployment simple and affordable for the MVP.

Recommended conceptual architecture:

                   USERS
                     |
                     v
             FRONTEND HOST
                     |
                     |
                     v
             NODE.JS SERVER
                     |
              WebSocket/HTTP
                     |
              In-memory rooms

The frontend and backend should be independently deployable.

Make sure the backend can run on a normal Node.js hosting platform.

Do not require expensive cloud infrastructure.

Document how to deploy.

==================================================
34. ENVIRONMENT CONFIGURATION
==================================================

Create:

.env.example

Never commit .env.

Example:

WEB_APP_URL=
SERVER_URL=
PORT=

The exact variables can be adjusted according to the implementation.

==================================================
35. TESTING
==================================================

Write tests for:

Cube Engine:

- solved state
- moves
- inverse moves
- scramble
- solve detection

Server:

- room creation
- room joining
- third-player rejection
- player disconnect
- game state transitions
- move validation
- sequence validation
- winner validation
- rematch

Integration:

- Player A creates room
- Player B joins
- both receive same scramble
- countdown occurs
- moves are synchronized
- player solves
- server declares winner

==================================================
36. ERROR HANDLING
==================================================

Create clear user-facing errors.

Examples:

"Room not found"

"Room is full"

"Battle has already started"

"Connection lost. Reconnecting..."

"Opponent disconnected"

"Invalid move"

Do not expose stack traces to users.

==================================================
37. DEVELOPMENT EXPERIENCE
==================================================

Provide:

- README
- installation instructions
- development commands
- production build commands
- environment configuration
- architecture explanation
- deployment instructions
- troubleshooting section

The project should be easy for another developer to clone and run.

==================================================
38. DEVELOPMENT PHASES
==================================================

Do NOT attempt to implement everything at once.

Build in phases.

PHASE 1:
Cube Engine

- logical cube
- moves
- scramble
- solved detection
- tests

PHASE 2:
3D Cube

- Three.js
- cubies
- materials
- camera
- layer rotation
- animations

PHASE 3:
Gesture System

- raycasting
- face selection
- swipe detection
- layer detection
- mobile gestures

PHASE 4:
Local Game

- timer
- scramble
- solve detection
- results

PHASE 5:
Multiplayer

- WebSocket
- rooms
- player joining
- synchronized scramble
- countdown
- authoritative server

PHASE 6:
Anti-Cheat / Validation

- server cube state
- move validation
- sequence numbers
- server timing
- rate limiting

PHASE 7:
Polish

- responsive UI
- sounds
- animations
- disconnect handling
- rematch

PHASE 8:
Testing

- unit tests
- integration tests
- multiplayer testing
- mobile testing

PHASE 9:
Production Preparation

- production build
- environment variables
- CORS
- WebSocket configuration
- logging
- error handling
- health endpoint

PHASE 10:
Deployment

Prepare the frontend and backend for real deployment.

==================================================
39. IMPORTANT ENGINEERING RULE
==================================================

Do not hide complexity inside huge files.

Prefer:

small modules
clear responsibilities
strong TypeScript types
reusable components
testable logic

Avoid:

god components
global mutable state everywhere
duplicated cube logic
hardcoded cube positions
hardcoded production URLs
client-trusted game results

==================================================
40. PERFORMANCE PRIORITY
==================================================

Priority order:

1. Correct cube mechanics
2. Natural interaction
3. Multiplayer correctness
4. Mobile usability
5. Performance
6. Visual polish

Do NOT sacrifice cube correctness for visual effects.

Do NOT sacrifice multiplayer integrity for convenience.

==================================================
41. WHAT I EXPECT FROM YOU
==================================================

Act as my technical lead throughout development.

Do not blindly generate thousands of lines of code in one response.

Instead:

1. Explain the architecture.
2. Break the project into milestones.
3. Implement one milestone at a time.
4. Explain important decisions briefly.
5. Provide complete code for each milestone.
6. Tell me exactly where every file belongs.
7. Give commands to run and test it.
8. Help debug errors I encounter.
9. Do not rewrite working systems unnecessarily.
10. Preserve previous architecture unless there is a strong reason to change it.

When something is technically difficult, explain the approach before implementing it.

==================================================
42. MVP DEFINITION
==================================================

The MVP is considered complete when two people can:

1. Open the website.
2. Create a room.
3. Share the room link.
4. Friend joins.
5. Both see the same 3D scrambled 3x3 cube.
6. Both press ready.
7. Countdown starts.
8. Both manipulate their cubes using natural mouse/touch gestures.
9. Both can rotate cube layers like a physical Rubik's Cube.
10. Both see their complete cube in 3D.
11. Server validates moves.
12. Server detects a legitimate solve.
13. First legitimate solver wins.
14. Both see the result.
15. Both can rematch.
16. The application can be deployed publicly.

No signup required.

==================================================
43. IMPORTANT: DO NOT OVERBUILD
==================================================

Do NOT implement these in the MVP:

- accounts
- OAuth
- database users
- friends
- global leaderboards
- ranking system
- matchmaking
- payments
- cosmetics
- clans
- tournaments
- chat
- social profiles

The first goal is:

MAKE THE 1v1 CUBE BATTLE WORK EXTREMELY WELL.

==================================================
44. FUTURE EXTENSIBILITY
==================================================

Design the architecture so these can be added later:

- 2x2
- 4x4
- ranked matchmaking
- ELO
- global leaderboard
- accounts
- player statistics
- replay system
- spectating
- tournaments
- custom scrambles
- daily challenges
- practice mode
- speedcubing algorithms
- ghost/replay battles

But DO NOT implement them now.

==================================================
45. FINAL QUALITY BAR
==================================================

The final product should feel like:

"A real browser game."

Not:

"A student Three.js demo."

Not:

"A CRUD application with a Rubik's Cube."

Not:

"A multiplayer UI mockup."

The experience should be:

OPEN → CREATE → INVITE → COUNTDOWN → SOLVE → WIN.

Fast.
Clean.
Competitive.
Responsive.
Fun.

The 3D cube interaction is the heart of the product.

==================================================
START
==================================================

First, do NOT immediately dump the entire project code.

First provide:

1. High-level architecture
2. Technology choices and justification
3. Project folder structure
4. Cube Engine design
5. Multiplayer architecture
6. Gesture-resolution approach
7. Anti-cheat approach
8. Deployment architecture
9. Development milestones

Then begin implementing PHASE 1: Cube Engine.

Do not move to Phase 2 until Phase 1 is tested and working.