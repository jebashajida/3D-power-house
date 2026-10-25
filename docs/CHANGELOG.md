# v1.1 - Outdoor movement and component voice guide

## Movement
- Replaced the original broad interior-X clamp with wall/major-equipment collision.
  The previous code clamped X to the indoor width whenever Z overlapped the
  building, even for an outdoor camera. This prevented routes around the sides.
- Added substepped movement, diagonal normalization and frame-delta limiting.
- Expanded walkable limits around both transmission towers.
- Added ground-height handling for the existing raised yard slab.
- Added explicit outside/yard/tower zone labels.
- Added keyboard reset on blur, visibility and pointer-lock changes.
- Added right-drag mouse-look fallback and a Mouse look button.
- Added five Go to destinations and a reversible orbit Overview.

## Click-to-hear inspection
- Added names, text and MP3 introductions for 39 component identities.
- All 27 named outdoor assemblies map to their own introduction.
- The indoor relay/meter display and individual safety items have distinct IDs.
- Pointer-free picking uses the cursor; pointer-locked picking uses the true
  canvas center. A nearer solid mesh prevents selecting through it.
- New selections stop the previous recording. Replay, Stop, volume and Voice
  on/off are available. Ambient hum is a separate control and is ducked while
  narration plays.
- Demo state labels do not imply live electrical data.

## Preserved
- Every original GLB is byte-identical.
- All original GLB positions, entrance animation and visual components remain.
- Original dependency versions are retained; this update adds no npm dependency.
