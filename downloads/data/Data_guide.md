# Data guide for manuscript v8.51

Open LIDAR_Viewer_Publication_V84_HF.html locally in a current browser. Standard curves offers three views. Original arrays retains the eight reference runs. HF-Spike compares the two December 22 instruments. Figure S6c compares Cq extraction rules for the earlier four-plex plate.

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

BioRad_MIC_standard_curves.csv contains the 32 five-point regressions, 160 individual observations and their well IDs for December 22. The slope is positive versus log10 relative dilution and negative versus log10 relative input. MIC sample order is inferred. These data are separate from the December 28 plate analyzed in Figure 8. The latter uses the measured row D standard and the files beginning Figure_8. The Table S5 map uses inclusive coordinates in HF_Spike_RBD.fasta.

The graphical abstract plots delta_Cq at each length minus delta_Cq at 51 bp for each reporter in Figure_8_summary.csv. The difference between the two 51 to 303 bp shifts is calculated using mean_Cq before calibration and delta_Cq after calibration.

For Figure 8, SYBR and SYBR Green denote the instrument channel used for the DNA-binding dye in NEB Luna Universal qPCR Master Mix (M3003X). Table S5 gives the reaction composition. Vaccine wells (A–C) and gBlock wells (D–G) each received 2 µL of the corresponding dilution in a 20 µL reaction.

Figure_S10.png is the original photograph of two vials labeled EN9581, with a printed expiry of 05/2021. Table S5 describes the single-vial experiment and the final 0.05% Triton X-100 concentration in vaccine wells.
