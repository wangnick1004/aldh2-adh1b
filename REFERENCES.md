# 參考文獻（APA 第 7 版）

影片最後的參考文獻頁使用同一份資料（`video/src/data/references.tsx`）。書目資料查證來源：PubMed（論文）、UniProt REST API（條目名稱與版本）、PDB 檔頭的 JRNL 紀錄（1CW3、1ZUM 的原始論文）、AFDB 模型頁（模型建立日期）。擷取日期 2026 年 12 月 2 日。

Chang, T.-G., Yen, T.-T., Wei, C.-Y., Hsiao, T.-H., & Chen, I.-C. (2023). Impacts of ADH1B rs1229984 and ALDH2 rs671 polymorphisms on risks of alcohol-related disorder and cancer. *Cancer Medicine, 12*(1), 747–759. https://doi.org/10.1002/cam4.4920

Cheng, J., Novati, G., Pan, J., Bycroft, C., Žemgulytė, A., Applebaum, T., Pritzel, A., Wong, L. H., Zielinski, M., Sargeant, T., Schneider, R. G., Senior, A. W., Jumper, J., Hassabis, D., Kohli, P., & Avsec, Ž. (2023). Accurate proteome-wide missense variant effect prediction with AlphaMissense. *Science, 381*(6664), Article eadg7492. https://doi.org/10.1126/science.adg7492

Crabb, D. W., Edenberg, H. J., Bosron, W. F., & Li, T. K. (1989). Genotypes for aldehyde dehydrogenase deficiency and alcohol sensitivity: The inactive ALDH2² allele is dominant. *The Journal of Clinical Investigation, 83*(1), 314–316. https://doi.org/10.1172/JCI113875

Google DeepMind & EMBL-EBI. (2025). *AF-P05091-F1: Aldehyde dehydrogenase, mitochondrial* (Version 6) [Data set]. AlphaFold Protein Structure Database. Retrieved December 2, 2026, from https://alphafold.ebi.ac.uk/entry/AF-P05091-F1

Jumper, J., Evans, R., Pritzel, A., Green, T., Figurnov, M., Ronneberger, O., Tunyasuvunakool, K., Bates, R., Žídek, A., Potapenko, A., Bridgland, A., Meyer, C., Kohl, S. A. A., Ballard, A. J., Cowie, A., Romera-Paredes, B., Nikolov, S., Jain, R., Adler, J., . . . Hassabis, D. (2021). Highly accurate protein structure prediction with AlphaFold. *Nature, 596*(7873), 583–589. https://doi.org/10.1038/s41586-021-03819-2

Larson, H. N., Weiner, H., & Hurley, T. D. (2005). Disruption of the coenzyme binding site and dimer interface revealed in the crystal structure of mitochondrial aldehyde dehydrogenase “Asian” variant. *The Journal of Biological Chemistry, 280*(34), 30550–30556. https://doi.org/10.1074/jbc.M502345200

Ni, L., Zhou, J., Hurley, T. D., & Weiner, H. (1999). Human liver mitochondrial aldehyde dehydrogenase: Three-dimensional structure and the restoration of solubility and activity of chimeric forms. *Protein Science, 8*(12), 2784–2790. https://doi.org/10.1110/ps.8.12.2784

Schrödinger, LLC. (n.d.). *The PyMOL molecular graphics system* [Computer software]. https://pymol.org

UniProt Consortium. (n.d.-a). *P00325 · ADH1B_HUMAN: Alcohol dehydrogenase 1B* (Entry version 239) [Data set]. UniProtKB. Retrieved December 2, 2026, from https://www.uniprot.org/uniprotkb/P00325/entry

UniProt Consortium. (n.d.-b). *P05091 · ALDH2_HUMAN: Aldehyde dehydrogenase, mitochondrial* (Entry version 268) [Data set]. UniProtKB. Retrieved December 2, 2026, from https://www.uniprot.org/uniprotkb/P05091/entry

UniProt Consortium. (2025). UniProt: The Universal Protein Knowledgebase in 2025. *Nucleic Acids Research, 53*(D1), D609–D617. https://doi.org/10.1093/nar/gkae1010

Varadi, M., Bertoni, D., Magana, P., Paramval, U., Pidruchna, I., Radhakrishnan, M., Tsenkov, M., Nair, S., Mirdita, M., Yeo, J., Kovalevskiy, O., Tunyasuvunakool, K., Laydon, A., Žídek, A., Tomlinson, H., Hariharan, D., Abrahamson, J., Green, T., Jumper, J., . . . Velankar, S. (2024). AlphaFold Protein Structure Database in 2024: Providing structure coverage for over 214 million protein sequences. *Nucleic Acids Research, 52*(D1), D368–D375. https://doi.org/10.1093/nar/gkad1011

Wang, X.-J. (2026a). *af-confidence* (Version 0.1.0) [Computer software]. GitHub. https://github.com/wangnick1004/af-confidence

Wang, X.-J. (2026b). *aldh2-adh1b: ALDH2/ADH1B alcohol-flush research with AlphaFold DB* [Computer software and data set]. GitHub. https://github.com/wangnick1004/aldh2-adh1b

## 待確認

- **作者英文名：** `Wang, X.-J.` 是依「王宣捷」的拼音推定，請依你習慣的英文拼法修改（`video/src/data/references.tsx` 與本檔）。
- **PyMOL 版本：** 若要寫出版本號，在 PyMOL 輸入 `print(cmd.get_version()[0])`，加到 `[Computer software]` 前，例如 `(Version 3.1.0)`。
