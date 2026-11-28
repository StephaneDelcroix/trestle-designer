Dining table

The drawings, CAD files, templates and STL downloads describe the STEEL BASE ONLY,
except the two files named "complete-table-visualization" (see below).
The base is 695 mm high. A 5 mm steel plate sits on top of each leg,
under the top: 4 x steel plate 350 x 135 x 5 mm, each lengthwise along its leg.
The full-table image adds them and a centered 2400 x 1050 x 40 mm oak top, with its
underside at 700 mm and top at 740 mm: the table is 740 mm high overall.
The top is 6 oak planks 180 mm wide, glued and trimmed to 1050 mm, running along
the table's length (outer planks trimmed to 165 mm:
165 + 180 + 180 + 180 + 180 + 165 mm across, 2400 mm long, 40 mm thick).
European oak, boards sawn from old air-dried oak beams.
This is a dimensional visualization, not a photograph or a fabrication detail for the
plates or the tabletop attachment.

Complete-table visualization solids (separate from the base-only exports):
  dining-table-complete-table-visualization.stl     (millimetres, full size)
  dining-table-complete-table-visualization-3d.dxf  (millimetres, 3D faces)
These contain the same base solids as dining-table.stl / dining-table-3d.dxf plus
4 plain 350 x 135 x 5 mm boxes for the steel plates, from 695 mm to 700 mm
(layer STEEL_PLATES_VISUALIZATION in the DXF), and the 2400 x 1050 x 40 mm oak top
as six plain plank boxes side by side, one per plank (layer TABLETOP_OAK_VISUALIZATION in the DXF),
centered over the base, from 700 mm to 740 mm. They are for visualization only:
no hollow tube cavities, welds, plate fixings, tabletop attachment, glue,
wood grain or edge profiles.

Base: four 80 x 80 x 3 mm square steel tubes, black painted finish (#202020).
Two leg types, two pieces each. The saved design parameters are unchanged.

Estimated weight (rounded to 0.5 kg):
  Base (steel tubes only): 57 kg, the app's hollow-section estimate, without welds, paint or fasteners
  4 steel plates 350 x 135 x 5 mm (7850 kg/m3): 7.5 kg
  Oak top 2400 x 1050 x 40 mm (air-dried European oak, assumed 700 kg/m3): 70.5 kg
  Total: 135 kg

The exported meshes describe solid outer geometry:
they do not model the tube cavities, wall cuts, weld beads or assembly tolerances.
The base is intended to be welded; these exports do not validate weld design,
structural capacity, stability or tabletop fixings. Verify fabrication details
with a qualified fabricator. Timber marking instructions in the core workshop
report describe geometric conventions, not steel fabrication instructions.

DXF: AutoCAD R2010, millimetres, drawings at model scale (1:1).
PDF plans: A3, fit-to-page scale printed on each sheet.
Templates: A4 tiles, 1:1, no printer calibration applied. Print at 100%, not
fit-to-page, and measure the 100 mm check bar before transferring any marks.
STL: The full-size assembled base (dining-table.stl) and complete-table
visualization (dining-table-complete-table-visualization.stl) are in millimetres.
These visualization meshes have separate, unjoined shells; neither is a
watertight single solid or ready to print as one piece.
The separate 1:10 leg A and B STLs have no boundary or non-manifold edges
when vertices are merged within 0.0001 mm. They lie on the print bed; print
two of each type. STL contains no material or color information.
.trestle: base design only; opening it keeps your current material setting.
Select steel, 3 mm wall thickness and black in the app to match this example.