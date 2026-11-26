import { CadPlatform, PlatformMapping, SyllabusDay } from '../types/cad';

export const CAD_SYLLABUS: SyllabusDay[] = [
  // =========================================================================
  // PHASE 1: SKETCHING DISCIPLINE & BASE SOLID FEATURES (Days 1–5)
  // =========================================================================
  {
    day: 1,
    phase: 1,
    phaseTitle: 'Sketching Discipline & Base Solid Features',
    title: 'UI, Navigation & Basic Sketch Entities',
    chapterRef: 'Dogra Ch. 1 & Ch. 2 Pt. 1',
    drillTitle: 'UI Overview & Core 2D Entities',
    drillDescription:
      'Ch. 1 UI overview + Ch. 2: Tutorials 1–2, Hands-on Test Drives 1–2 (Lines, Tangent Arcs via Line tool, Rectangles, Circles, Arcs, Slots, Splines).',
    scratchTitle: '2D Linkage & Cam Profile',
    scratchDescription:
      'Sketch a closed slotted crank arm and an asymmetric cam profile using tangent arcs and control-point splines.',
    auditChecklist: [
      'Confirm closed sketch profile shading with zero micro-gaps at arc endpoints.',
      'Check 0 Degrees of Freedom (all black lines in Fusion 360/Onshape; all green lines in FreeCAD).',
      'Inspect profile dimensions & save/export clean 2D sketch or thin pad as .STEP/.STL.',
    ],
    fusionTools: {
      workspace: 'DESIGN → Create Sketch',
      tools: [
        'Line (L)',
        'Hold-drag Tangent Arc',
        'Center Rectangle',
        'Slot',
        'Control Point Spline',
      ],
      summary:
        'DESIGN → Create Sketch (Line (L), hold-drag Tangent Arc, Center Rectangle, Slot, Control Point Spline).',
    },
    onshapeTools: {
      workspace: 'Part Studio → Sketch',
      tools: [
        'Line (L)',
        'Tangent Arc (A)',
        'Center Point Rectangle (R)',
        'Slot',
        'Spline',
      ],
      summary:
        'Sketch (Line (L), Tangent Arc (A), Center Point Rectangle (R), Slot, Spline).',
    },
    freecadTools: {
      workspace: 'Sketcher Workbench',
      tools: [
        'Polyline (M-key tangent arc)',
        'Centered Rectangle',
        'Slot',
        'B-Spline',
        'Validate Sketch',
      ],
      summary:
        'Sketcher Workbench (Polyline M-key tangent arc mode, Centered Rectangle, Slot, B-Spline).',
    },
    focusOn:
      'Smooth tangent transitions without breaking profile loops; orbit/pan navigation muscle memory.',
    watchOutFor:
      'Micro-gaps at arc endpoints preventing closed region shading (Show Profile / Validate Sketch).',
    estimatedMinutes: '60–75 min',
  },
  {
    day: 2,
    phase: 1,
    phaseTitle: 'Sketching Discipline & Base Solid Features',
    title: 'Sketch Modification & Construction Geometry',
    chapterRef: 'Dogra Ch. 3',
    drillTitle: 'Modify, Pattern & Construction Drills',
    drillDescription:
      'Ch. 3: Tutorials 1–3, Hands-on Test Drives 1–2 (Trim, Extend, Offset, Construction Entities, Mirror, Rectangular/Circular Sketch Patterns, Fillet, Chamfer).',
    scratchTitle: 'Ventilated Motor Mounting Plate',
    scratchDescription:
      'Sketch a NEMA 17 / BLDC faceplate with slotted mounting holes and a circular cooling-vent pattern.',
    auditChecklist: [
      'Verify bolt-circle pitch ring and centerlines are toggled to Construction geometry.',
      'Check 0 Degrees of Freedom after Trim/Mirror operations (no blue/white surviving lines).',
      'Test thin extrude in Aluminum 6061, inspect mass/volume, and export .STEP/.STL.',
    ],
    fusionTools: {
      workspace: 'DESIGN → Sketch Modify',
      tools: [
        'Trim (T)',
        'Extend',
        'Offset (O)',
        'Construction (X)',
        'Mirror',
        'Rectangular/Circular Sketch Pattern',
        'Sketch Fillet',
      ],
      summary:
        'Trim (T), Extend, Offset (O), Construction (X), Mirror, Rectangular/Circular Sketch Pattern, Sketch Fillet.',
    },
    onshapeTools: {
      workspace: 'Part Studio → Sketch',
      tools: [
        'Trim (M)',
        'Extend',
        'Offset (O)',
        'Construction (Q)',
        'Mirror',
        'Linear/Circular Sketch Pattern',
        'Sketch Fillet',
      ],
      summary:
        'Trim (M), Extend, Offset (O), Construction (Q), Mirror, Linear/Circular Sketch Pattern, Sketch Fillet.',
    },
    freecadTools: {
      workspace: 'Sketcher Workbench',
      tools: [
        'Trim',
        'Extend',
        'Offset',
        'Toggle Construction (G,N)',
        'Symmetry',
        'Array',
        'Fillet',
      ],
      summary:
        'Sketcher Trim, Extend, Offset, Toggle Construction (G,N), Symmetry, Array, Fillet.',
    },
    focusOn:
      'Converting centerlines and bolt-circle pitch rings to construction geometry before patterning.',
    watchOutFor:
      'Trimming away shared constraint references, causing surviving lines to turn under-defined (blue/white).',
    estimatedMinutes: '60–75 min',
  },
  {
    day: 3,
    phase: 1,
    phaseTitle: 'Sketching Discipline & Base Solid Features',
    title: 'Geometric Constraints & Parametric Variables',
    chapterRef: 'Dogra Ch. 4',
    drillTitle: 'Constraint Solver & Parameter Equations',
    drillDescription:
      'Ch. 4: Tutorials 1–3, Hands-on Test Drives 1–2 (Coincident, Collinear, Perpendicular, Parallel, Tangent, Concentric, Equal, Midpoint, Symmetry; Driven vs Driving Dimensions).',
    scratchTitle: '4-Slot Geneva Wheel',
    scratchDescription:
      'Build a fully constrained (all black in Fusion/Onshape; all green, 0 DOF in FreeCAD) 2D Geneva drive wheel driven by parameters (crank_radius, pin_dia, slot_width).',
    auditChecklist: [
      'Change crank_radius or pin_dia in parameters and confirm clean zero-error rebuild.',
      'Verify 0 Degrees of Freedom (all black lines in Fusion/Onshape; all green lines in FreeCAD).',
      'Extrude wheel to plate thickness, assign Aluminum 6061, check mass, and export .STEP.',
    ],
    fusionTools: {
      workspace: 'DESIGN → Constraints & Parameters',
      tools: [
        'Constraints (Tangent, Symmetric, Equal, Midpoint)',
        'Modify → Change Parameters (fx)',
        'Driven vs Driving Dimension',
      ],
      summary:
        'Constraints (Tangent, Symmetric, Equal, Midpoint) + Modify → Change Parameters (fx).',
    },
    onshapeTools: {
      workspace: 'Part Studio → Constraints & Variables',
      tools: [
        'Constraints (Tangent, Symmetric, Equal, Midpoint)',
        '#variables / Variable Studio',
        'Driven Dimension',
      ],
      summary:
        'Constraints (Tangent, Symmetric, Equal, Midpoint) + #variables / Variable Studio.',
    },
    freecadTools: {
      workspace: 'Sketcher + VarSet',
      tools: [
        'Sketcher Constraints',
        'VarSet (Variable Set)',
        'Reference Dimension Toggle',
      ],
      summary: 'Sketcher Constraints + VarSet (Variable Set).',
    },
    focusOn:
      'Applying geometric constraints before adding numerical dimensions; anchoring geometry to the Origin.',
    watchOutFor:
      'Over-constraining symmetrical parts with duplicate dimensions instead of using Equal and Symmetric constraints.',
    estimatedMinutes: '60–75 min',
  },
  {
    day: 4,
    phase: 1,
    phaseTitle: 'Sketching Discipline & Base Solid Features',
    title: 'Base Solid Features: Extrude / Pad & Cut / Pocket',
    chapterRef: 'Dogra Ch. 5 Pt. 1',
    drillTitle: 'Extrude / Pad & Cut / Pocket Operations',
    drillDescription:
      'Ch. 5: Tutorials 1–2, Hands-on Test Drives 1–2 (Extrude Start/Extent/Direction/Operation, ViewCube & Visual Styles).',
    scratchTitle: '90° Aluminium Extrusion Gusset',
    scratchDescription:
      'Model an L-shaped corner bracket with counterbored mounting holes and weight-reduction pockets.',
    auditChecklist: [
      'Confirm pocket/hole cuts use Through All or To Object/Face instead of brittle blind depths.',
      'Verify 0 Degrees of Freedom across every sketch in the timeline/tree.',
      'Assign Aluminum 6061, inspect mass & volume, and export clean .STEP and .STL.',
    ],
    fusionTools: {
      workspace: 'DESIGN → Solid Create',
      tools: [
        'Create → Extrude (E)',
        'New Body / Join / Cut',
        'Symmetric',
        'To Object',
      ],
      summary:
        'Create → Extrude (E) (New Body, Join, Cut, Symmetric, To Object).',
    },
    onshapeTools: {
      workspace: 'Part Studio → Solid',
      tools: [
        'Extrude (Shift+E)',
        'New / Add / Remove',
        'Symmetric',
        'Up to Face',
      ],
      summary:
        'Extrude (Shift+E) (New, Add, Remove, Symmetric, Up to Face).',
    },
    freecadTools: {
      workspace: 'Part Design Workbench',
      tools: [
        'Part Design → Pad',
        'Pocket',
        'Symmetric to plane',
        'Through all / Up to face',
      ],
      summary:
        'Part Design → Pad & Pocket (Symmetric to plane, Through all, Up to face).',
    },
    focusOn:
      'Using Symmetric extrusions for centered parts so primary origin planes remain usable for later mirroring.',
    watchOutFor:
      'Blind depth cuts that fail to update when part thickness changes—use Through All or To Object/Face.',
    estimatedMinutes: '60–75 min',
  },
  {
    day: 5,
    phase: 1,
    phaseTitle: 'Sketching Discipline & Base Solid Features',
    title: 'Base Solid Features: Revolve & Groove',
    chapterRef: 'Dogra Ch. 5 Pt. 2',
    drillTitle: 'Revolve & Axisymmetric Solids',
    drillDescription:
      'Ch. 5: Tutorial 3, Hands-on Test Drive 3 (Revolve Axis, Angle, Full/Symmetric/Two-Side).',
    scratchTitle: 'Stepped Timing Pulley Blank & Flanged Bushing',
    scratchDescription:
      'Model a multi-diameter shaft collar and grooved pulley blank from a single half-section revolve sketch.',
    auditChecklist: [
      'Check half-section profile uses diametric dimensions across the construction centerline.',
      'Verify 0 Degrees of Freedom and zero self-intersections along the revolve axis.',
      'Assign Aluminum 6061, inspect mass/volume & rotational inertia, and export .STEP/.STL.',
    ],
    fusionTools: {
      workspace: 'DESIGN → Solid Revolve',
      tools: ['Create → Revolve', 'New Body', 'Join', 'Cut', 'Centerline Diameter'],
      summary: 'Create → Revolve (New Body, Join, Cut).',
    },
    onshapeTools: {
      workspace: 'Part Studio → Solid',
      tools: ['Revolve (Shift+W)', 'New', 'Add', 'Remove', 'Diameter Dimension'],
      summary: 'Revolve (Shift+W) (New, Add, Remove).',
    },
    freecadTools: {
      workspace: 'Part Design Workbench',
      tools: ['Part Design → Revolution', 'Groove', 'Construction Axis'],
      summary: 'Part Design → Revolution & Groove.',
    },
    focusOn:
      'Dimensioning diameters across a construction centerline rather than manually dividing by 2.',
    watchOutFor:
      'Self-intersecting revolve profiles or open lines along the axis of revolution.',
    estimatedMinutes: '60–75 min',
  },

  // =========================================================================
  // PHASE 2: DATUM GEOMETRY & MULTI-FEATURE MODELING (Days 6–12)
  // =========================================================================
  {
    day: 6,
    phase: 2,
    phaseTitle: 'Datum Geometry & Multi-Feature Modeling',
    title: 'Construction / Datum Planes, Axes & Points',
    chapterRef: 'Dogra Ch. 6',
    drillTitle: 'Reference Geometry & Datum Planes',
    drillDescription:
      'Ch. 6: Tutorials 1–2, Hands-on Test Drives 1–3 (Offset Plane, Plane at Angle, Tangent Plane, Midplane, Axis through Cylinder/Two Planes, Point at Intersection).',
    scratchTitle: '35° Angled Sensor/Camera Mount',
    scratchDescription:
      'Create a bracket with a mounting flange tilted at 35° using offset and angled construction planes.',
    auditChecklist: [
      'Verify angled datum plane references origin geometry rather than fragile part faces.',
      'Confirm all sketches on datum planes are 0 DOF and orient cleanly.',
      'Assign Aluminum 6061, inspect mass & bounding volume, and export .STEP/.STL.',
    ],
    fusionTools: {
      workspace: 'DESIGN → Construct',
      tools: [
        'Offset Plane',
        'Plane at Angle',
        'Midplane',
        'Axis Through Cylinder',
        'Point at Intersection',
      ],
      summary:
        'Construct (Offset Plane, Plane at Angle, Midplane, Axis Through Cylinder, Point at Intersection).',
    },
    onshapeTools: {
      workspace: 'Part Studio → Plane & Mate',
      tools: [
        'Plane (Offset, Plane point, Line angle, Midplane)',
        'Mate Connector',
      ],
      summary:
        'Plane (Offset, Plane point, Line angle, Midplane) & Mate Connector.',
    },
    freecadTools: {
      workspace: 'Part Design → Datums',
      tools: [
        'Datum Plane',
        'Datum Line',
        'Datum Point',
        'Attachment Offset',
      ],
      summary:
        'Part Design → Datum Plane, Datum Line, Datum Point & Attachment Offset.',
    },
    focusOn:
      'Building clean reference planes off origin geometry rather than fragile part faces.',
    watchOutFor:
      'Flipping plane normal direction unexpectedly when sketching on angled datum planes.',
    estimatedMinutes: '60–75 min',
  },
  {
    day: 7,
    phase: 2,
    phaseTitle: 'Datum Geometry & Multi-Feature Modeling',
    title: 'Advanced Extrude/Revolve, Multi-Profile Sketches, Project & 3D Curves',
    chapterRef: 'Dogra Ch. 7',
    drillTitle: 'Multi-Profile, Project & Mass Inspection',
    drillDescription:
      'Ch. 7: Tutorials 1–2, Hands-on Test Drives 1–2 (Multi-profile sketches, Projecting edges, Projected/Intersection 3D curves, Physical Materials & Mass Properties).',
    scratchTitle: 'Clevis Fork Joint',
    scratchDescription:
      'Use multi-profile extrusions and projected edges to build a U-shaped clevis end with aligned pin bores; verify mass in Aluminum 6061.',
    auditChecklist: [
      'Verify pin bores are coaxial and projected references are minimal & stable.',
      'Confirm 0 Degrees of Freedom across master and secondary sketches.',
      'Verify mass/volume in Aluminum 6061, run geometry check, and export .STEP/.STL.',
    ],
    fusionTools: {
      workspace: 'DESIGN → Project & Physical Material',
      tools: [
        'Project (P)',
        'Project to Surface',
        'Intersection Curve',
        'Physical Material',
        'Properties (Mass)',
      ],
      summary:
        'Project (P), Project to Surface, Intersection Curve, Physical Material & Properties (Mass).',
    },
    onshapeTools: {
      workspace: 'Part Studio → Use & Mass',
      tools: [
        'Use (U)',
        'Projected Curve',
        'Assign Material',
        'Display Mass Properties',
      ],
      summary:
        'Use (U), Projected Curve, Assign Material & Display Mass Properties.',
    },
    freecadTools: {
      workspace: 'Part Design / Part',
      tools: [
        'External Geometry',
        'Part → Section/Projection',
        'Check Geometry',
        'Material & Volume Inspection',
      ],
      summary:
        'External Geometry, Part → Section/Projection, Check Geometry & Material/Volume inspection.',
    },
    focusOn:
      'Reusing one master multi-contour sketch for multiple extrude/pad depths.',
    watchOutFor:
      'Projecting unnecessary edges that break downstream if an upstream fillet changes.',
    estimatedMinutes: '60–75 min',
  },
  {
    day: 8,
    phase: 2,
    phaseTitle: 'Datum Geometry & Multi-Feature Modeling',
    title: 'Sweep, Loft & 3D Sketches',
    chapterRef: 'Dogra Ch. 8 Pt. 1',
    drillTitle: 'Sweeps, Lofts & 3D Path Routing',
    drillDescription:
      'Ch. 8: Tutorials 1–2, Hands-on Test Drive 1 (Single-path & Guide-rail Sweep, Multi-profile Loft with Guide Rails/Centerline, 3D Sketches).',
    scratchTitle: 'Ducted Fan Intake Shroud',
    scratchDescription:
      'Loft a square mounting flange smoothly into a circular duct, and sweep a tubular wire-routing guide along a 3D multi-plane path.',
    auditChecklist: [
      'Inspect loft transitions for twist or pinch defects and verify sweep bend radii exceed profile radius.',
      'Confirm all section sketches and guide rails are 0 DOF.',
      'Check Aluminum 6061 mass/wall integrity and export clean .STEP/.STL.',
    ],
    fusionTools: {
      workspace: 'DESIGN → Sweep & Loft',
      tools: [
        'Create → Sweep',
        'Create → Loft',
        'Sketch Palette → 3D Sketch',
        'Guide Rails / Centerline',
      ],
      summary:
        'Create → Sweep, Create → Loft, Sketch Palette → 3D Sketch.',
    },
    onshapeTools: {
      workspace: 'Part Studio → Sweep & Loft',
      tools: ['Sweep', 'Loft', '3D Fit Spline', 'Guide Curves'],
      summary: 'Sweep, Loft, 3D Fit Spline.',
    },
    freecadTools: {
      workspace: 'Part Design / Curves',
      tools: [
        'Part Design → Additive Pipe',
        'Additive Loft',
        'Draft / Curves 3D Wire',
      ],
      summary:
        'Part Design → Additive Pipe, Additive Loft, Draft/Curves 3D Wire.',
    },
    focusOn:
      'Matching vertex counts or adding guide curves so lofts do not twist.',
    watchOutFor:
      'Sweep profile radius exceeding the path tightest bend radius (self-intersection failure).',
    estimatedMinutes: '60–75 min',
  },
  {
    day: 9,
    phase: 2,
    phaseTitle: 'Datum Geometry & Multi-Feature Modeling',
    title: 'Ribs, Webs, Emboss, Holes, Threads & Coils',
    chapterRef: 'Dogra Ch. 8 Pt. 2',
    drillTitle: 'Structural Ribs, Parametric Holes & Helix',
    drillDescription:
      'Ch. 8: Tutorials 3–4, Hands-on Test Drive 2 (Rib, Web, Emboss, Hole tool, Modeled vs Cosmetic Threads, Helical Coil, Pipe).',
    scratchTitle: 'Reinforced Gearbox Cover & Helical Spring',
    scratchDescription:
      'Model a plate stiffened with internal ribs, add ISO M6/M8 threaded holes, and generate a compression spring via Coil/Helix.',
    auditChecklist: [
      'Confirm fasteners use parametric Hole tool (ISO M6/M8) rather than raw circles.',
      'Verify rib sketch lines are 0 DOF and coil pitch does not self-intersect.',
      'Inspect Aluminum 6061 mass/volume, check geometry, and export .STEP/.STL.',
    ],
    fusionTools: {
      workspace: 'DESIGN → Specialized Features',
      tools: [
        'Create → Rib',
        'Web',
        'Emboss',
        'Hole (H)',
        'Thread (Modeled/Cosmetic)',
        'Coil',
        'Pipe',
      ],
      summary:
        'Create → Rib, Web, Emboss, Hole (H), Thread (Modeled/Cosmetic), Coil, Pipe.',
    },
    onshapeTools: {
      workspace: 'Part Studio → Features',
      tools: [
        'Rib',
        'Hole (ISO metric tapped/counterbore)',
        'Helix + Sweep',
        'Wrap',
      ],
      summary:
        'Rib, Hole (ISO metric tapped/counterbore), Helix + Sweep, Wrap.',
    },
    freecadTools: {
      workspace: 'Part Design + Fasteners',
      tools: [
        'Part Design → Rib',
        'Hole (threaded)',
        'Additive Helix',
        'ShapeString',
        'Fasteners Workbench',
      ],
      summary:
        'Part Design → Rib, Hole (threaded), Additive Helix, ShapeString & Fasteners Workbench.',
    },
    focusOn:
      'Using the parametric Hole feature instead of plain extruded circles for standard fasteners.',
    watchOutFor:
      'Over-modeling hundreds of cosmetic helical threads that bog down viewport performance—only model physical threads when 3D printing or verifying clearance.',
    estimatedMinutes: '60–75 min',
  },
  {
    day: 10,
    phase: 2,
    phaseTitle: 'Datum Geometry & Multi-Feature Modeling',
    title: '3D Patterns & Mirroring',
    chapterRef: 'Dogra Ch. 9',
    drillTitle: 'Feature & Body Patterning',
    drillDescription:
      'Ch. 9: Tutorials 1–2, Hands-on Test Drives 1–3 (Rectangular Pattern, Circular Pattern, Pattern on Path, Mirroring Features/Faces/Bodies).',
    scratchTitle: 'Spur Gear Blank & Roller Chain Sprocket',
    scratchDescription:
      'Model a single tooth space, circular-pattern it around the pitch circle, and mirror symmetric hub bosses.',
    auditChecklist: [
      'Confirm patterning was done at the 3D Feature/Body level rather than overloading the 2D sketch solver.',
      'Verify seed tooth sketch is 0 DOF and tooth count updates cleanly.',
      'Assign Aluminum 6061, inspect mass/volume, and export .STEP/.STL.',
    ],
    fusionTools: {
      workspace: 'DESIGN → Pattern & Mirror',
      tools: [
        'Create → Pattern (Rectangular, Circular, Pattern on Path)',
        'Create → Mirror',
      ],
      summary:
        'Create → Pattern (Rectangular, Circular, Pattern on Path) & Create → Mirror.',
    },
    onshapeTools: {
      workspace: 'Part Studio → Pattern & Mirror',
      tools: [
        'Linear Pattern',
        'Circular Pattern',
        'Curve Pattern',
        'Mirror (Part/Feature/Face)',
      ],
      summary:
        'Linear Pattern, Circular Pattern, Curve Pattern, Mirror (Part/Feature/Face).',
    },
    freecadTools: {
      workspace: 'Part Design → Transformations',
      tools: [
        'LinearPattern',
        'PolarPattern',
        'Mirrored',
        'MultiTransform',
      ],
      summary:
        'Part Design → LinearPattern, PolarPattern, Mirrored, MultiTransform.',
    },
    focusOn:
      'Patterning Features or Bodies/Parts in 3D rather than bogging down the 2D sketch solver with dense sketch arrays.',
    watchOutFor:
      'Forgetting to check Reapply features / Transform options when patterning complex booleans.',
    estimatedMinutes: '60–75 min',
  },
  {
    day: 11,
    phase: 2,
    phaseTitle: 'Datum Geometry & Multi-Feature Modeling',
    title: 'Press Pull, Constant/Variable/Full-Round Fillets & Chamfers',
    chapterRef: 'Dogra Ch. 10 Pt. 1',
    drillTitle: 'Edge Treatments & Direct Face Offset',
    drillDescription:
      'Ch. 10: Tutorials 1–2, Hands-on Test Drive 1 (Direct face offset, Constant/Variable/Chord-length/Full-round Fillets, Equal/Two-distance Chamfers).',
    scratchTitle: 'Cast Connecting Rod',
    scratchDescription:
      'Model an I-beam section connecting rod using variable-radius fillets at the big/small end transitions and full-round fillets along the beam edges.',
    auditChecklist: [
      'Confirm cosmetic edge-break fillets and chamfers sit at the bottom of the feature tree.',
      'Verify all base sketches are 0 DOF and no fillets swallow adjacent edges.',
      'Inspect Aluminum 6061 mass, run Check Geometry/interference, and export .STEP/.STL.',
    ],
    fusionTools: {
      workspace: 'DESIGN → Modify',
      tools: [
        'Modify → Press Pull (Q)',
        'Fillet (F) (Constant, Variable, Full Round)',
        'Chamfer',
      ],
      summary:
        'Modify → Press Pull (Q), Fillet (F) (Constant, Variable, Full Round), Chamfer.',
    },
    onshapeTools: {
      workspace: 'Part Studio → Modify',
      tools: [
        'Fillet (Shift+F) (Constant, Variable, Full round)',
        'Chamfer',
        'Move Face',
      ],
      summary:
        'Fillet (Shift+F) (Constant, Variable, Full round), Chamfer, Move Face.',
    },
    freecadTools: {
      workspace: 'Part Design / Part',
      tools: [
        'Part Design → Fillet',
        'Chamfer',
        'Part → Fillet (variable radius)',
      ],
      summary:
        'Part Design → Fillet & Chamfer, Part → Fillet (variable radius).',
    },
    focusOn:
      'Applying structural load-path fillets first, and cosmetic edge-break fillets/chamfers at the very end of the timeline/tree.',
    watchOutFor:
      'Fillet radius exceeding adjacent wall thickness or swallowing a neighboring edge.',
    estimatedMinutes: '60–75 min',
  },
  {
    day: 12,
    phase: 2,
    phaseTitle: 'Datum Geometry & Multi-Feature Modeling',
    title: 'Shell, Draft, Combine & Split Body',
    chapterRef: 'Dogra Ch. 10 Pt. 2',
    drillTitle: 'Thin-Wall Shelling, Draft & Split Bodies',
    drillDescription:
      'Ch. 10: Test Drive 2 (Shell inward/outward, Fixed-plane & Parting-line Draft, Combine Join/Cut/Intersect, Split Face & Split Body).',
    scratchTitle: 'Two-Piece Snap-Fit Electronics Enclosure',
    scratchDescription:
      'Model a solid outer block, hollow it with Shell, add 2° draft, and use Split to separate top and bottom halves with a stepped alignment lip.',
    auditChecklist: [
      'Verify uniform wall thickness across top and bottom halves with no Shell self-intersections.',
      'Confirm alignment lip clearance & 0-DOF sketches on standoffs.',
      'Check mass/volume of both bodies and export clean .STEP and .STL.',
    ],
    fusionTools: {
      workspace: 'DESIGN → Modify',
      tools: [
        'Modify → Shell',
        'Draft',
        'Combine',
        'Split Face',
        'Split Body',
      ],
      summary: 'Modify → Shell, Draft, Combine, Split Face, Split Body.',
    },
    onshapeTools: {
      workspace: 'Part Studio → Modify',
      tools: ['Shell', 'Draft', 'Boolean', 'Split'],
      summary: 'Shell, Draft, Boolean, Split.',
    },
    freecadTools: {
      workspace: 'Part Design / Part',
      tools: [
        'Part Design → Thickness',
        'Draft',
        'Boolean',
        'Part → Slice Apart',
      ],
      summary: 'Part Design → Thickness, Draft, Boolean, Part → Slice Apart.',
    },
    focusOn:
      'Shelling before adding internal mounting standoffs and lip grooves so uniform wall thickness is preserved.',
    watchOutFor:
      'Sharp internal corners causing Shell / Thickness offset self-intersections—fillet external corners before shelling.',
    estimatedMinutes: '60–75 min',
  },

  // =========================================================================
  // PHASE 3: ASSEMBLIES, KINEMATICS, EXPLODED VIEWS & 2D DRAWINGS (Days 13–18)
  // =========================================================================
  {
    day: 13,
    phase: 3,
    phaseTitle: 'Assemblies, Kinematics, Exploded Views & 2D Drawings',
    title: 'Bottom-Up Assemblies, Grounding & Basic Joints/Mates',
    chapterRef: 'Dogra Ch. 11 Pt. 1',
    drillTitle: 'Assembly Grounding & Core Joints',
    drillDescription:
      'Ch. 11: Tutorial 1 (Bottom-up workflow, Inserting components, Grounding/Fixing base part, Rigid/Fastened, Revolute, Slider joints).',
    scratchTitle: 'Four-Bar Linkage Mechanism',
    scratchDescription:
      'Model crank, coupler, rocker, and base links separately, insert them into an assembly, ground the base, and animate full-range motion.',
    auditChecklist: [
      'Confirm exactly one base/frame link is grounded/fixed.',
      'Animate crank rotation 360° (or full Grashof rocker arc) without binding.',
      'Check assembly mass in Aluminum 6061 and export full assembly .STEP.',
    ],
    fusionTools: {
      workspace: 'DESIGN → Assemble',
      tools: [
        'Assemble → Joint (J) (Rigid, Revolute, Slider)',
        'Ground Base Component',
        'Animate Joint',
      ],
      summary:
        'Assemble → Joint (J) (Rigid, Revolute, Slider) + Ground base component.',
    },
    onshapeTools: {
      workspace: 'Assembly Tab',
      tools: [
        'Fix',
        'Fastened Mate',
        'Revolute Mate',
        'Slider Mate',
        'Animate',
      ],
      summary:
        'Assembly Tab (Fix, Fastened Mate, Revolute Mate, Slider Mate).',
    },
    freecadTools: {
      workspace: 'Assembly Workbench',
      tools: ['Toggle Grounded', 'Fixed', 'Revolute', 'Slider'],
      summary: 'Assembly Workbench (Toggle Grounded, Fixed, Revolute, Slider).',
    },
    focusOn:
      'Grounding exactly one stationary frame component first and checking remaining Degrees of Freedom.',
    watchOutFor:
      'Over-constraining a closed four-bar loop with redundant axial constraints that lock up rotation.',
    estimatedMinutes: '65–75 min',
  },
  {
    day: 14,
    phase: 3,
    phaseTitle: 'Assemblies, Kinematics, Exploded Views & 2D Drawings',
    title: 'Advanced Mates, Joint Limits & Motion Coupling',
    chapterRef: 'Dogra Ch. 11 Pt. 2',
    drillTitle: 'Cylindrical, Pin-Slot & Joint Limits',
    drillDescription:
      'Ch. 11: Tutorial 2, Hands-on Test Drive 1 (Cylindrical, Pin-Slot, Planar, Ball joints, Joint Limits, Contact Sets / Motion Links).',
    scratchTitle: 'Slider-Crank Piston Assembly',
    scratchDescription:
      'Constrain a crankshaft, connecting rod, and piston with Revolute and Cylindrical joints/mates plus stroke limits so the piston reciprocates cleanly.',
    auditChecklist: [
      'Verify linear piston stroke limits prevent crashing into TDC/BDC stops.',
      'Confirm Cylindrical mate on wrist pin avoids redundant axial lock.',
      'Check assembly interference/mass and export .STEP.',
    ],
    fusionTools: {
      workspace: 'DESIGN → Assemble',
      tools: [
        'Joint (Cylindrical, Pin-Slot, Planar, Ball)',
        'Edit Joint Limits',
        'Enable Contact Sets',
      ],
      summary:
        'Joint (Cylindrical, Pin-Slot, Planar, Ball), Edit Joint Limits, Enable Contact Sets.',
    },
    onshapeTools: {
      workspace: 'Assembly Tab',
      tools: ['Cylindrical', 'Pin Slot', 'Planar', 'Ball Mates', 'Limits'],
      summary: 'Cylindrical, Pin Slot, Planar, Ball Mates + Limits.',
    },
    freecadTools: {
      workspace: 'Assembly Workbench',
      tools: ['Cylindrical', 'Ball', 'Distance/Angle Limits'],
      summary: 'Assembly Cylindrical, Ball, Distance/Angle limits.',
    },
    focusOn:
      'Using Cylindrical instead of a second Revolute on the wrist pin so minor axial tolerances never lock the mechanism.',
    watchOutFor:
      'Forgetting to set realistic min/max travel limits on linear sliders.',
    estimatedMinutes: '65–75 min',
  },
  {
    day: 15,
    phase: 3,
    phaseTitle: 'Assemblies, Kinematics, Exploded Views & 2D Drawings',
    title: 'Top-Down Multi-Part Design & Joint Origins / Mate Connectors',
    chapterRef: 'Dogra Ch. 12',
    drillTitle: 'Top-Down Studios & Coupled Motion',
    drillDescription:
      'Ch. 12: Tutorial 1, Hands-on Test Drive 1 (Top-down modeling in one file/studio, Joint Origins / Mate Connectors between two faces, Gear/Rack motion links).',
    scratchTitle: '2-Finger Parallel Servo Gripper',
    scratchDescription:
      'Design the base, left/right fingers, and linkage bars in-place using shared parameters and coupled Revolute joints/mates so both jaws close symmetrically.',
    auditChecklist: [
      'Confirm both left and right jaws move symmetrically via Motion Link / Gear Relation.',
      'Verify every in-place part has explicit joints/mates (not left floating).',
      'Check closed-jaw clearance, Aluminum 6061 mass, and export .STEP.',
    ],
    fusionTools: {
      workspace: 'DESIGN → Top-Down Assemble',
      tools: [
        'New Component',
        'As-Built Joint (Shift+J)',
        'Joint Origin',
        'Motion Link',
      ],
      summary:
        'New Component, As-Built Joint (Shift+J), Joint Origin, Motion Link.',
    },
    onshapeTools: {
      workspace: 'Multi-part Part Studio + Assembly',
      tools: [
        'Multi-part Part Studio',
        'Explicit Mate Connectors',
        'Gear / Rack Relation',
      ],
      summary:
        'Multi-part Part Studio + explicit Mate Connectors + Gear/Rack Relation.',
    },
    freecadTools: {
      workspace: 'Part Design + Assembly',
      tools: [
        'Multi-body Part Design',
        'LCS (Local Coordinate System)',
        'Gear / Rack-and-Pinion Coupling',
      ],
      summary:
        'Multi-body Part Design + LCS + Gear/Rack-and-Pinion joint coupling.',
    },
    focusOn:
      'Designing interlocking linkage hole spacing in one shared sketch/studio so every pivot aligns automatically.',
    watchOutFor:
      'Leaving parts floating in an assembly without joints/mates just because they were modeled in-place.',
    estimatedMinutes: '65–75 min',
  },
  {
    day: 16,
    phase: 3,
    phaseTitle: 'Assemblies, Kinematics, Exploded Views & 2D Drawings',
    title: 'Exploded Views & Disassembly Sequences',
    chapterRef: 'Dogra Ch. 13',
    drillTitle: 'Exploded Trajectories & Callouts',
    drillDescription:
      'Ch. 13: Tutorial 1, Hands-on Test Drive 1 (Exploded view trajectories, grouped fastener pulls, annotations/callouts, camera states).',
    scratchTitle: 'Exploded Assembly Sequence',
    scratchDescription:
      'Take your Day 14 or Day 15 assembly and build a clean stepped disassembly sequence separating fasteners, linkages, and housing plates along logical pull axes.',
    auditChecklist: [
      'Confirm fasteners & pins pull out along their coaxial axis before housings separate.',
      'Verify zero collision paths during exploded animation playback.',
      'Save named exploded state/view ready for Day 18 BOM sheet & export .STEP.',
    ],
    fusionTools: {
      workspace: 'ANIMATION Workspace',
      tools: [
        'Transform Components',
        'Auto Explode',
        'Callout',
        'Publish Video',
      ],
      summary:
        'ANIMATION Workspace (Transform Components, Auto Explode, Callout, Publish Video).',
    },
    onshapeTools: {
      workspace: 'Assembly → Exploded Views',
      tools: ['Exploded Views panel', 'Explode Step', 'Mate Animate'],
      summary: 'Exploded Views panel (Assembly tab) + Mate Animate.',
    },
    freecadTools: {
      workspace: 'Exploded Assembly Workbench',
      tools: [
        'Exploded Assembly Workbench (Addon Manager)',
        'Step Trajectories',
        'Group Disassembly',
      ],
      summary:
        'Exploded Assembly Workbench (Addon Manager) + step trajectories.',
    },
    focusOn:
      'Pulling concentric pins and fasteners along their actual assembly axis before separating main housings.',
    watchOutFor:
      'Moving sub-parts through solid walls instead of following realistic physical disassembly order.',
    estimatedMinutes: '60–75 min',
  },
  {
    day: 17,
    phase: 3,
    phaseTitle: 'Assemblies, Kinematics, Exploded Views & 2D Drawings',
    title: '2D Manufacturing Drawings: Base, Projected, Section & Detail Views',
    chapterRef: 'Dogra Ch. 14 Pt. 1',
    drillTitle: 'Orthographic, Section & Detail Views',
    drillDescription:
      'Ch. 14: Tutorial 1 (Drawing workspace setup, First vs Third Angle projection, Base/Projected views, Full/Half/Offset Section views, Detail views).',
    scratchTitle: 'Detail Part Manufacturing Sheet',
    scratchDescription:
      'Generate a multi-view 2D engineering drawing of your Day 7 Clevis or Day 9 Cover including a full section view and a 2:1 magnified detail view.',
    auditChecklist: [
      'Confirm projection standard (Third Angle vs First Angle) matches title block symbol.',
      'Check section hatching & 2:1 detail scale callouts are crisp and readable.',
      'Export 2D drawing sheet to .PDF and .DXF alongside 3D .STEP.',
    ],
    fusionTools: {
      workspace: 'DRAWING Workspace',
      tools: ['Base View', 'Projected View', 'Section View', 'Detail View'],
      summary:
        'DRAWING Workspace (Base View, Projected View, Section View, Detail View).',
    },
    onshapeTools: {
      workspace: 'Drawing Tab',
      tools: [
        'Create Drawing (ISO A3/A4)',
        'Projected View',
        'Section View',
        'Detail View',
      ],
      summary:
        'Create Drawing (ISO A3/A4, Projected View, Section View, Detail View).',
    },
    freecadTools: {
      workspace: 'TechDraw Workbench',
      tools: [
        'Insert Page',
        'Projection Group',
        'Section View',
        'Detail View',
      ],
      summary:
        'TechDraw Workbench (Insert Page, Projection Group, Section View, Detail View).',
    },
    focusOn:
      'Choosing the front view that shows the most characteristic contour with the fewest hidden lines.',
    watchOutFor:
      'Mixing First-Angle and Third-Angle projection symbols in the title block.',
    estimatedMinutes: '60–75 min',
  },
  {
    day: 18,
    phase: 3,
    phaseTitle: 'Assemblies, Kinematics, Exploded Views & 2D Drawings',
    title: 'Dimensioning Standards, Center Marks, BOM & Exports',
    chapterRef: 'Dogra Ch. 14 Pt. 2',
    drillTitle: 'Datum Dimensioning, Balloons & BOM Tables',
    drillDescription:
      'Ch. 14: Test Drive 1 (Linear/Aligned/Baseline/Ordinate dimensions, Centerlines & Center Marks, Surface Texture, BOM table, Balloons, PDF/DWG/DXF/CSV export).',
    scratchTitle: 'Assembly Sheet & BOM',
    scratchDescription:
      'Create an assembly drawing sheet from your Day 16 exploded view complete with numbered balloons, a Bill of Materials table, and PDF/DXF export.',
    auditChecklist: [
      'Verify every bolt circle/hole has Center Marks and no feature is double-dimensioned.',
      'Confirm BOM item numbers match numbered balloons and material/mass columns populate.',
      'Export complete drawing to .PDF/.DXF and BOM to .CSV.',
    ],
    fusionTools: {
      workspace: 'DRAWING Workspace',
      tools: [
        'Center Mark',
        'Ordinate Dimension',
        'Parts List (BOM)',
        'Balloon',
        'Export PDF/DWG/DXF/CSV',
      ],
      summary:
        'DRAWING (Center Mark, Ordinate Dimension, Parts List BOM, Balloon, Export PDF/DWG/DXF/CSV).',
    },
    onshapeTools: {
      workspace: 'Drawing Tab',
      tools: [
        'Centermark',
        'Ordinate Dimension',
        'BOM Table',
        'Callout (Balloons)',
        'Export PDF/DXF',
      ],
      summary:
        'Centermark, Ordinate Dimension, BOM Table, Callout (Balloons), Export PDF/DXF.',
    },
    freecadTools: {
      workspace: 'TechDraw + Spreadsheet',
      tools: [
        'TechDraw Centerlines',
        'Balloons',
        'Spreadsheet BOM',
        'Export PDF/DXF',
      ],
      summary:
        'TechDraw Centerlines, Balloons, Spreadsheet BOM, Export PDF/DXF.',
    },
    focusOn:
      'Dimensioning from datum edges (baseline/ordinate) rather than chaining tolerances across features.',
    watchOutFor:
      'Double-dimensioning the same feature across two orthographic views.',
    estimatedMinutes: '65–75 min',
  },

  // =========================================================================
  // PHASE 4: CAPSTONE GRADUATION DRILLS (Days 19–21)
  // =========================================================================
  {
    day: 19,
    phase: 4,
    phaseTitle: 'Capstone Mechanical Systems & Production Packages',
    title: 'Bench Vise Assembly (Capstone 1)',
    chapterRef: 'Capstone 1 — Kinematics & Screw Coupling',
    drillTitle: 'Hybrid Assembly Architecture Review',
    drillDescription:
      'Review multi-component assembly tree planning, grounded base frame strategy, and helical pitch motion coupling (pitch = 2 mm/rev) before building.',
    scratchTitle: 'Bench Vise Assembly',
    scratchDescription:
      'Model a fixed jaw, movable jaw, trapezoidal lead screw, handle, and base plate; assemble with Slider, Cylindrical, and Screw motion coupling (pitch = 2 mm/rev) so turning the handle translates the jaw linearly.',
    auditChecklist: [
      'Verify 360° handle rotation translates movable jaw linearly by exactly 2 mm with zero collar interference.',
      'Confirm all component sketches are 0 DOF and base plate is grounded.',
      'Inspect total assembly mass in Aluminum 6061 / Steel and export .STEP.',
    ],
    fusionTools: {
      workspace: 'DESIGN → Solid & Assemble',
      tools: [
        'Slider + Cylindrical Joints',
        'Motion Link (2 mm/rev)',
        'Edit Joint Limits',
        'Interference Check',
      ],
      summary:
        'Components + Revolute/Slider/Cylindrical Joints + Motion Link (2 mm/rev) + Interference Check.',
    },
    onshapeTools: {
      workspace: 'Part Studio + Assembly',
      tools: [
        'Slider + Cylindrical Mates',
        'Screw Relation (2 mm/rev)',
        'Interference Detection',
      ],
      summary:
        'Multi-part Studio + Slider/Cylindrical Mates + Screw Relation (2 mm/rev) + Interference Detection.',
    },
    freecadTools: {
      workspace: 'Part Design + Assembly',
      tools: [
        'Assembly Slider + Cylindrical',
        'Screw / Distance Coupling',
        'Part → Check Geometry',
      ],
      summary:
        'Part Design + Assembly Workbench (Slider, Cylindrical, Screw pitch coupling) + Check Geometry.',
    },
    focusOn:
      'End-to-end bottom-up + top-down hybrid workflow with realistic mechanical screw pitch coupling.',
    watchOutFor:
      'Interference between the lead screw collar and movable jaw housing during full travel.',
    estimatedMinutes: '75 min',
  },
  {
    day: 20,
    phase: 4,
    phaseTitle: 'Capstone Mechanical Systems & Production Packages',
    title: 'Planetary Gearbox Stage (Capstone 2)',
    chapterRef: 'Capstone 2 — Parametric Gear Kinematics',
    drillTitle: 'Parametric Gear Geometry & Center Distance',
    drillDescription:
      'Set up parametric pitch-circle equations (Z_ring = Z_sun + 2 * Z_planet and center distance a = m * (Z_sun + Z_planet) / 2) in your platform variable table.',
    scratchTitle: 'Planetary Gearbox Stage',
    scratchDescription:
      'Model a sun gear, 3 planet gears, carrier plate, and internal ring gear (Z_ring = Z_sun + 2 * Z_planet); constrain with Revolute joints/mates and gear relations to verify tooth meshing and reduction ratio.',
    auditChecklist: [
      'Verify sun-planet-ring meshing at multiple rotation angles without tooth overlap.',
      'Confirm parametric module m and tooth counts Z_sun, Z_planet drive center distance cleanly.',
      'Check Aluminum 6061 assembly mass and export .STEP.',
    ],
    fusionTools: {
      workspace: 'DESIGN → Parameters & Assemble',
      tools: [
        'Change Parameters (fx)',
        'Spur Gear Script / Tooth Pattern',
        'Revolute Joints',
        'Motion Link (Gear Ratio)',
      ],
      summary:
        'Change Parameters (fx) + Circular Tooth Pattern + Revolute Joints + Motion Link gear ratios.',
    },
    onshapeTools: {
      workspace: 'Part Studio + Assembly',
      tools: [
        'Variable Studio (#m, #Z_sun)',
        'Revolute Mates',
        'Gear Relation',
        'Interference Check',
      ],
      summary:
        'Variable Studio + Spur Gear / Circular Pattern + Revolute Mates + Gear Relation.',
    },
    freecadTools: {
      workspace: 'Part Design + FCGear / Assembly',
      tools: [
        'VarSet (m, Z_sun, Z_planet)',
        'Gear Workbench / PolarPattern',
        'Assembly Revolute + Gear Coupling',
      ],
      summary:
        'VarSet + FCGear / PolarPattern + Assembly Workbench Revolute & Gear ratio coupling.',
    },
    focusOn:
      'Parametric pitch-circle spacing driven by module m and tooth counts Z_sun, Z_planet.',
    watchOutFor:
      'Incorrect center-to-center distance a = m * (Z_sun + Z_planet) / 2 causing tooth overlap.',
    estimatedMinutes: '75 min',
  },
  {
    day: 21,
    phase: 4,
    phaseTitle: 'Capstone Mechanical Systems & Production Packages',
    title: 'Complete Production Package & Cross-CAD Rebuild Check (Capstone 3)',
    chapterRef: 'Capstone 3 — Production Release & Cross-CAD Check',
    drillTitle: 'Cross-CAD Rebuild & Portfolio Audit',
    drillDescription:
      'Switch the CAD Platform Toggle to a second CAD tool (FreeCAD 1.0+ or Onshape) and rebuild one core sub-assembly to verify cross-platform parametric fluency.',
    scratchTitle: 'Complete Production Package',
    scratchDescription:
      'Take either capstone assembly through the complete pipeline—mass properties check, exploded view, and a multi-sheet 2D drawing package (Sheet 1: Exploded Assembly + BOM; Sheets 2–3: Critical Part Manufacturing Drawings with Section Views + PDF/STEP export).',
    auditChecklist: [
      'Confirm Sheet 1 Exploded Assembly + BOM balloons match Sheets 2–3 part drawings.',
      'Verify title blocks are 100% populated, center marks present, and assembly root grounded.',
      'Export final .STEP assembly + multi-sheet .PDF drawing package and log final benchmark.',
    ],
    fusionTools: {
      workspace: 'DESIGN + ANIMATION + DRAWING',
      tools: [
        'Properties (Mass)',
        'Animation Explode',
        'Multi-Sheet Drawing (BOM + Section)',
        'Export PDF & STEP',
      ],
      summary:
        'Mass Properties + Animation Exploded View + Multi-Sheet Drawing (BOM + Section Views) + PDF/STEP Export.',
    },
    onshapeTools: {
      workspace: 'Assembly + Exploded + Drawing',
      tools: [
        'Display Mass Properties',
        'Exploded View',
        'Multi-Sheet Drawing + BOM',
        'Export PDF & STEP',
      ],
      summary:
        'Mass Properties + Exploded View + Multi-Sheet Drawing (BOM + Section Views) + PDF/STEP Export.',
    },
    freecadTools: {
      workspace: 'Assembly + Exploded + TechDraw',
      tools: [
        'Check Geometry & Mass',
        'Exploded Assembly',
        'TechDraw Multi-Page + BOM',
        'Export PDF & STEP',
      ],
      summary:
        'Check Geometry + Exploded Assembly + TechDraw Multi-Sheet Drawings (BOM + Sections) + PDF/STEP Export.',
    },
    focusOn:
      'Producing a portfolio-ready .STEP + .PDF drawing package you can attach directly to GitHub/portfolio showcases.',
    watchOutFor:
      'Unfilled title block fields, missing center marks on bolt circles, or ungrounded assembly roots.',
    estimatedMinutes: '75 min',
  },
];

export function getPlatformMapping(
  day: SyllabusDay,
  platform: CadPlatform
): PlatformMapping {
  switch (platform) {
    case 'fusion360':
      return day.fusionTools;
    case 'onshape':
      return day.onshapeTools;
    case 'freecad':
      return day.freecadTools;
  }
}

export function getSyllabusDay(dayNumber: number): SyllabusDay {
  return (
    CAD_SYLLABUS.find((d) => d.day === dayNumber) ?? CAD_SYLLABUS[0]
  );
}
