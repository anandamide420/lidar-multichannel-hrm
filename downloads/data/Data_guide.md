# Data guide for manuscript v8.57

Open LIDAR_Viewer_Publication_V84_HF.html locally in a current browser. Standard curves offers four views. Original arrays retains the eight reference runs. HF-Spike compares the two December 22 instruments. The December 28 view shows the 16 Figure 8 standard curves. Figure S6c compares Cq extraction rules for the earlier four-plex plate.

## Study plate map

The V84 Plate Viewer provides all 3,326 amplification curves from 1,196 qPCR reactions across 17 plates. In Traces, open Study plate map below Plate key. The same inventory is in Study_plate_map.csv. Each run and well combination occurs once. Original run titles are retained to match the archive. “Dual” in a historical run title can refer to multiplexing Spike and Ori. In the paper, 2D LIDAR means that two labeled primers report on one product.

- Runs 1–13 cover 996 original array wells. Run 2 uses the viewer’s corrected 180° orientation. For runs 1 and 2 (mixed 6 and 7), the operator identified FL8095 for Spike in row D and recalled using the same lot for Ori in row B. The row B assignment is provisional. The Bio-Rad exports do not list vial lots. Version 8.53 changed the lot annotation for B1–B10 on each plate. It leaves controls, unassigned samples, concentrations and quantitative results unchanged.
- Run 14 includes 40 wells from the two-Prober experiment, including four primer-omission blanks. Runs 1–14 together contribute 3,006 amplification curves.
- Runs 15–16 each cover 40 standards and eight controls. The Standard curves tab shows the 80 standards. The MIC sample order is inferred. Run 17 contains the 64 wells in Figure_8_well_data.csv. These three plates contribute 320 amplification curves and appear in the same Run selector. The HF-Spike shortcut also opens them directly.
- The 1,196 wells include 172 Pfizer vaccine wells, 95 Moderna vaccine wells, 758 gBlock wells, 167 no-template controls and four primer-omission blanks. Fluorescence channels, isolated-Prober melts and reanalyses add no wells. Well counts measure technical replication and cannot establish the number of unique vials.

## Ori primer assignments

Runs 1, 2, 3, 5 and 6 used the ten-assay Ori layout. Column 1 (label 50) measured 55 bp. Runs 7, 8, 9, 11, 12 and 13 used the expanded layout. Columns 1 and 2 (labels 40 and 50) measured 45 and 48 bp. The nine shared products measure 65, 75, 85, 95, 105, 145, 197, 263 and 311 bp. Their column positions shift by one. Primer names identify oligos regardless of vaccine brand.

Ori_array_mapping.csv lists both layouts with sequences, inclusive coordinates, plate labels and aligned lengths. Sequences follows the selected Ori layout by default. Choose Both layouts to inspect all 12 Ori primers. Spike references remain available throughout. The original V84 calculations, exclusions and nominal fit axes are unchanged. The GC chart uses aligned lengths. A blank Ori field indicates no mapped Ori assay for that well.

## Figure S6c

The Bio-Rad plate was Cy5_Q705_Spike_Ori_Pfizer_serial_dilution_new_50mer_with_FAM_HEX_Taqman.pcrd, instrument CT018502. The comparison uses Spike labels 100, 150, 200 and 250 and Ori labels 100 and 150 across rows A–F. A reporter pair is counted only if both channels crossed. The last paired dilution for each assay supplies the lowest-input comparison. The six dilution levels are unreplicated.

Figure_S6c_RFU.csv contains the amplification export at source precision. Figure_S6c_channel_calls.csv checks all 188 stored Cq values, including assays outside the six shown. The reconstruction subtracts each well's mean of cycles 1–8 and applies 15% of the largest corrected RFU observed across the entire channel. Linear interpolation between successive cycles reproduces every archived value after rounding to three decimals. This is an empirical reconstruction of the archived rule.

Figure_S6c_threshold_audit.csv provides all 36 candidate pairs under six calculations. Empty cells denote absent crossings. The letters and numbers below identify the method column.

- stored8 uses V84 standard-curve values at their stored precision.
- channel8 reconstructs those values from the full-precision export.
- channel5 holds the reconstructed channel thresholds constant and subtracts the cycles 1–5 mean.
- fixed8 uses 300 RFU and the cycles 1–8 mean.
- fixed5 uses 300 RFU and the cycles 1–5 mean.
- viewer5 repeats fixed5 on V84's rounded RFU traces, as in Figure_S6c_check.csv.

The median hydrolysis minus LIDAR Cq was 0.42 using the stored points and 1.34 with fixed5. The original rule omits Spike F8 and F9. The common 300 RFU rule omits Spike F8 and Ori F7. Both rules retain 34 pairs, of which 33 coincide. For these 33 the corresponding medians were 0.39 and 1.34. Changing thresholds can move different reporters by different amounts. These offsets alone do not measure relative detection limits.

## HF-Spike

Select 22 Dec Bio-Rad, 22 Dec MIC or 28 Dec EN9581 from the HF-Spike shortcut in the Run panel. Each run includes all 8 products, including the revised 204 bp assay. The Sequences tab provides the 383 bp reference, modified Prober, eight reverse primers, amplicon diagram, GC profiles and downloads. Choose All arrays to compare the original primer sets.

The December 22 Bio-Rad run includes the exported derivative traces. Original melt RFU was unavailable for this run. The December 28 Bio-Rad run includes both raw and derivative traces. For the MIC, the viewer includes the original raw measurements plus centered melt derivatives calculated at 0.1 °C intervals using ±0.45 °C. The plate shows the native MIC IDs 1–48. The display uses A–E for Samples 1–5 and H for water. MIC cycles 0–39 are displayed as 1–40. A derivative maximum in the 72–92 °C window can occur even in a well without a Cq crossing. See the Raw data tab for all wells. The derivative settings for these three plates are fixed.

The December 28 DNA calculator uses the plate’s four-point dilution regressions separately by reporter and length. Figure 8 itself compares the vaccine mean with the measured D well. The calculator opens with the Figure 8 threshold and also supports the earlier 200 RFU method with unscaled or length-normalized SYBR. The assumed 1 ng/µL stock and 7,824 bp plasmid are editable scenario inputs. Four short assays extrapolate above the standards. No NTC enters the fit. The 303 bp Cy5 control pair warrants review. The seven-length sensitivity view omits this length from both medians and both Poisson fits. Analytical outputs from the original arrays retain their own settings.

BioRad_MIC_standard_curves.csv contains the 32 five-point regressions, 160 individual observations and their well IDs for December 22. The slope is positive versus log10 relative dilution and negative versus log10 relative input. MIC sample order is inferred. These data are separate from the December 28 plate analyzed in Figure 8. The latter uses the measured row D standard and the files beginning Figure_8. The Table S5 map uses inclusive coordinates in HF_Spike_RBD.fasta.

The graphical abstract plots delta_Cq at each length minus delta_Cq at 51 bp for each reporter in Figure_8_summary.csv. The difference between the two 51 to 303 bp shifts is calculated using mean_Cq before calibration and delta_Cq after calibration.

For Figure 8, SYBR and SYBR Green denote the instrument channel used for the DNA-binding dye in NEB Luna Universal qPCR Master Mix (M3003X). Table S5 gives the reaction composition. Vaccine wells (A–C) and gBlock wells (D–G) each received 2 µL of the corresponding dilution in a 20 µL reaction.

Figure_S10.png is the original photograph of two vials labeled EN9581, with a printed expiry of 05/2021. Table S5 describes the single-vial experiment and the final 0.05% Triton X-100 concentration in vaccine wells.

## Plasmid-equivalent DNA per dose

Figure 9 in the Results of the main paper and Section S7 of the supplement convert the December 28 Figure 8 plate (one BNT162b2 vial, lot EN9581) to raw plasmid-equivalent nanograms per dose.

HF_Spike_stock_measurements_2026-12-30.csv lists the December 30, 2026 measurements of the 383 bp HF-Spike-RBD gBlock stock: three Qubit dsDNA HS readings and one Agilent TapeStation HS reading taken after a 1:5 dilution. The stock concentration used is the equal-weight mean of the Qubit mean (1.62 ng/µL) and the TapeStation value (1.835 ng/µL), 1.7275 ng/µL, compared with the nominal 1 ng/µL from the IDT specification.

Figure8_ng_per_dose_measured_stock.csv gives raw plasmid-equivalent ng/dose for each HF-Spike length and reporter (Cy5 LIDAR and SYBR Green), calculated from the Figure 8 Cq values at 300 RFU with a 300 µL dose and a 7,824 bp plasmid. Columns give the value at the nominal 1 ng/µL stock, at the Qubit mean, at the TapeStation value and at the method mean of 1.7275 ng/µL, plus the Poisson-adjusted value at the method mean. Figure 9 and Table S7 report the raw values at 1.7275 ng/µL. Rows marked Above range (51–105 bp) have vaccine means above the top standard and are extrapolated.
