// 參考文獻（APA 第 7 版）。書目資料查證來源：PubMed（論文）、UniProt REST API（條目）、
// PDB 檔頭 JRNL 紀錄（1CW3、1ZUM 的原始論文）、AFDB 模型頁（模型建立日期 2025-08-01）。
// 規則：依第一作者姓氏排序；作者 21 位以上列前 19 位、「. . .」、最後一位；
// 同一作者無年份者以 n.d.-a/-b 區分並排在有年份者之前；期刊名與卷數為斜體；擷取日 2026-12-02。
import type { ReactNode } from "react";

export const REFERENCES: ReactNode[] = [
  <>Chang, T.-G., Yen, T.-T., Wei, C.-Y., Hsiao, T.-H., &amp; Chen, I.-C. (2023). Impacts of ADH1B rs1229984 and ALDH2 rs671 polymorphisms on risks of alcohol-related disorder and cancer. <i>Cancer Medicine, 12</i>(1), 747–759. https://doi.org/10.1002/cam4.4920</>,
  <>Cheng, J., Novati, G., Pan, J., Bycroft, C., Žemgulytė, A., Applebaum, T., Pritzel, A., Wong, L. H., Zielinski, M., Sargeant, T., Schneider, R. G., Senior, A. W., Jumper, J., Hassabis, D., Kohli, P., &amp; Avsec, Ž. (2023). Accurate proteome-wide missense variant effect prediction with AlphaMissense. <i>Science, 381</i>(6664), Article eadg7492. https://doi.org/10.1126/science.adg7492</>,
  <>Crabb, D. W., Edenberg, H. J., Bosron, W. F., &amp; Li, T. K. (1989). Genotypes for aldehyde dehydrogenase deficiency and alcohol sensitivity: The inactive ALDH2² allele is dominant. <i>The Journal of Clinical Investigation, 83</i>(1), 314–316. https://doi.org/10.1172/JCI113875</>,
  <>Google DeepMind &amp; EMBL-EBI. (2025). <i>AF-P05091-F1: Aldehyde dehydrogenase, mitochondrial</i> (Version 6) [Data set]. AlphaFold Protein Structure Database. Retrieved December 2, 2026, from https://alphafold.ebi.ac.uk/entry/AF-P05091-F1</>,
  <>Jumper, J., Evans, R., Pritzel, A., Green, T., Figurnov, M., Ronneberger, O., Tunyasuvunakool, K., Bates, R., Žídek, A., Potapenko, A., Bridgland, A., Meyer, C., Kohl, S. A. A., Ballard, A. J., Cowie, A., Romera-Paredes, B., Nikolov, S., Jain, R., Adler, J., . . . Hassabis, D. (2021). Highly accurate protein structure prediction with AlphaFold. <i>Nature, 596</i>(7873), 583–589. https://doi.org/10.1038/s41586-021-03819-2</>,
  <>Larson, H. N., Weiner, H., &amp; Hurley, T. D. (2005). Disruption of the coenzyme binding site and dimer interface revealed in the crystal structure of mitochondrial aldehyde dehydrogenase “Asian” variant. <i>The Journal of Biological Chemistry, 280</i>(34), 30550–30556. https://doi.org/10.1074/jbc.M502345200</>,
  <>Ni, L., Zhou, J., Hurley, T. D., &amp; Weiner, H. (1999). Human liver mitochondrial aldehyde dehydrogenase: Three-dimensional structure and the restoration of solubility and activity of chimeric forms. <i>Protein Science, 8</i>(12), 2784–2790. https://doi.org/10.1110/ps.8.12.2784</>,
  <>Schrödinger, LLC. (n.d.). <i>The PyMOL molecular graphics system</i> [Computer software]. https://pymol.org</>,
  <>UniProt Consortium. (n.d.-a). <i>P00325 · ADH1B_HUMAN: Alcohol dehydrogenase 1B</i> (Entry version 239) [Data set]. UniProtKB. Retrieved December 2, 2026, from https://www.uniprot.org/uniprotkb/P00325/entry</>,
  <>UniProt Consortium. (n.d.-b). <i>P05091 · ALDH2_HUMAN: Aldehyde dehydrogenase, mitochondrial</i> (Entry version 268) [Data set]. UniProtKB. Retrieved December 2, 2026, from https://www.uniprot.org/uniprotkb/P05091/entry</>,
  <>UniProt Consortium. (2025). UniProt: The Universal Protein Knowledgebase in 2025. <i>Nucleic Acids Research, 53</i>(D1), D609–D617. https://doi.org/10.1093/nar/gkae1010</>,
  <>Varadi, M., Bertoni, D., Magana, P., Paramval, U., Pidruchna, I., Radhakrishnan, M., Tsenkov, M., Nair, S., Mirdita, M., Yeo, J., Kovalevskiy, O., Tunyasuvunakool, K., Laydon, A., Žídek, A., Tomlinson, H., Hariharan, D., Abrahamson, J., Green, T., Jumper, J., . . . Velankar, S. (2024). AlphaFold Protein Structure Database in 2024: Providing structure coverage for over 214 million protein sequences. <i>Nucleic Acids Research, 52</i>(D1), D368–D375. https://doi.org/10.1093/nar/gkad1011</>,
  <>Wang, H.-J. (2026a). <i>af-confidence</i> (Version 0.1.0) [Computer software]. GitHub. https://github.com/wangnick1004/af-confidence</>,
  <>Wang, H.-J. (2026b). <i>aldh2-adh1b: ALDH2/ADH1B alcohol-flush research with AlphaFold DB</i> [Computer software and data set]. GitHub. https://github.com/wangnick1004/aldh2-adh1b</>,
];
