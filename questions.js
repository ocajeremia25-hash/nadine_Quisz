const questions = [
  // ==================== GEH 2018 ====================
  {
    question: "Glukokortikosteroid dapat digunakan untuk mengatasi peradangan pada IBD. Untuk mengatasi efek sampingnya dapat diganti dengan obat:",
    options: ["Azathiopirin", "Sulfasalazine", "Anti TNF alpha", "Monoclonal antibody", "Methotrexate"],
    answer: "Azathiopirin"
  },
  {
    question: "Seorang laki-laki berusia 47 tahun datang ke poli RS diantar istrinya dengan keluhan benjolan di anus. Keluhan ini sudah dirasakan pasien sejak kurang lebih 1 minggu ini. Benjolan dirasa pasien keluar terlebih dahulu sebelum keluar saat BAB. Biasanya disertai darah segar yang keluar setelah feses dan terasa nyeri. Benjolan dapat masuk secara spontan. Pasien jarang makan makanan berserat dan lebih banyak duduk dalam beraktivitas sehari-hari. Apa diagnosis yang paling mungkin pada pasien?",
    options: ["Prolapse rekti", "Hemoroid grade 3-4", "Hemoroid grade 1-2", "Abses peri anal", "Fistula peri anal"],
    answer: "Hemoroid grade 1-2"
  },
  {
    question: "Kontraksi otot polos saluran cerna yang menghasilkan gerakan pada sistem pencernaan disebut:",
    options: ["Motilitas", "Peristaltik", "Segmentasi", "Absorbsi", "Reabsorbsi"],
    answer: "Motilitas"
  },
  {
    question: "Mensekresi HCl dan enzim untuk memulai pencernaan protein merupakan salah satu fungsi:",
    options: ["Saliva", "Lambung", "Usus halus", "Usus besar", "Rektum"],
    answer: "Lambung"
  },
  {
    question: "Pada sediaan histologi jejunum, apa nama lapisan yang ditunjukkan pada nomor 1?",
    options: ["Tunika mukosa", "Tunika submukosa", "Tunika muskularis", "Tunika serosa", "Vili"],
    answer: "Tunika mukosa"
  },
  {
    question: "Seorang wanita berusia 22 tahun datang berobat dengan keluhan mencret sebanyak 7 kali sejak tadi pagi. Mencret dengan air muncrat dan perut kembung. Pasien merasa tidak nyaman setelah makan di warung. Dari pemeriksaan fisik dicurigai diare yang disebabkan oleh infeksi bakteri. Apakah bakteri yang menginfeksi pasien tersebut?",
    options: ["Escherichia coli", "Shigella dysentriae", "Salmonella", "Herpes virus", "Clostridium tetani"],
    answer: "Escherichia coli"
  },
  {
    question: "Seorang pasien dirawat dengan keluhan perubahan minimal dalam memori, konsentrasi, dan koordinasi. Pasien didiagnosis sirosis hati stadium dekompensasi dengan ensefalopati hepatik grade 0. Apakah nutrisi yang tepat diberikan pada pasien ini?",
    options: ["Nutrisi enteral rehidrasi oralit", "Nutrisi enteral mengandung prebiotik", "Nutrisi enteral mengandung probiotik", "Disakarida laktulosa (galaktosidofruktosa)", "Nutrisi enteral mengandung branched chain amino acid, arginine"],
    answer: "Nutrisi enteral mengandung branched chain amino acid, arginine"
  },
  {
    question: "Pada proses aktif absorbsi, dengan menggunakan energi dalam bentuk ATP. Nutrisi yang menggunakan mekanisme ini adalah:",
    options: ["Glukosa", "Lemak", "Air", "Mineral", "Vitamin"],
    answer: "Glukosa"
  },
  {
    question: "Seorang laki-laki berusia 30 tahun datang ke poli RS dengan keluhan nyeri saat buang air besar sejak 1 minggu terakhir. Nyeri dirasakan seperti tersayat benda tajam dan bertahan hingga 30 menit. Keluhan disertai dengan keluarnya darah segar. Kotorannya sering keras. Rasa sakit membuatnya takut bila akan BAB. Apa diagnosis yang paling mungkin?",
    options: ["Hemoroid grade 3-4", "Fistula anal", "Ulkus rektal", "Ulkus perianal", "Fisura anus"],
    answer: "Fisura anus"
  },
  {
    question: "Seorang pria berusia 21 tahun dicurigai terinfeksi virus pada heparnya. Virus hepatitis yang menginfeksi ini sangat pandai merubah dirinya dengan cepat sehingga tubuh tidak dapat melawan virus dengan efektif. Apakah jenis virus yang menginfeksi pasien tersebut?",
    options: ["HAV", "HBV", "HCV", "HDV", "HEV"],
    answer: "HCV"
  },
  {
    question: "Seorang perempuan berusia 35 tahun datang dengan keluhan muntah dan nyeri ulu hati selama 5 hari. Ia telah minum obat sirup antasida dari apotek, namun tidak menghilangkan muntah. Tidak tersedia obat PPI. Pengobatan yang dapat diberikan dapat berupa:",
    options: ["Domperidone", "Antasida tablet", "Ranitidine", "Domperidone + ranitidine", "Antasida + ranitidine"],
    answer: "Domperidone + ranitidine"
  },
  {
    question: "Seorang laki-laki berusia 46 tahun datang ke praktek dokter dengan keluhan nyeri perut kanan atas sejak 3 bulan yang lalu. Terdapat penurunan nafsu makan, BB menurun, serta riwayat keluarga meninggal karena muntah darah dan perut membuncit. Pada pemeriksaan hepar teraba keras berbenjol, nyeri ketuk (+), bruit (+). Apakah diagnosis yang tepat pada kasus diatas?",
    options: ["Hepatoma", "Hepatitis kronis", "Abses hepar", "Limfoma", "Fatty liver"],
    answer: "Hepatoma"
  },
  {
    question: "Seorang perempuan, 35 tahun datang ke poliklinik umum RS dengan keluhan nyeri ulu hati disertai rasa terbakar, sulit menelan, mual, dan muntah 2 kali. Pasien sudah berobat dan mendapat ranitidine tapi tidak mengalami perbaikan. Apa diagnosis yang paling tepat untuk kasus tersebut?",
    options: ["Dyspepsia", "GERD", "Gastritis", "Kolestitis", "Kolelithiasis"],
    answer: "GERD"
  },
  {
    question: "Klinis karakteristik toksin botulinum:",
    options: [
      "Miosis pupil menetap, mukosa kering, kelumpuhan otot progresif, mortalitas tinggi",
      "Dilatasi pupil yang menetap, mukosa kering, kelumpuhan otot progresif, mortalitas tinggi",
      "Dilatasi pupil yang reversibel, mukosa kering, kelumpuhan otot progresif, mortalitas tinggi",
      "Dilatasi pupil menetap, hipersalivasi, kelumpuhan otot progresif, mortalitas tinggi",
      "Dilatasi pupil yang menetap, mukosa kering, kelumpuhan otot progresif, mortalitas rendah"
    ],
    answer: "Dilatasi pupil yang menetap, mukosa kering, kelumpuhan otot progresif, mortalitas tinggi"
  },
  {
    question: "Pemeriksaan yeyunum dan ileum dengan:",
    options: ["USG", "Barium swallow", "Barium enema", "Barium follow through", "Polos abdomen"],
    answer: "Barium follow through"
  },
  {
    question: "Saraf yang mengatur kontraksi eksternal anal sphincter:",
    options: ["Saraf pudendal", "Saraf sakral 2-4", "Saraf lumbal 5 - sakral 4", "Saraf pelvik", "Saraf lumbal 1 - lumbal 3"],
    answer: "Saraf pudendal"
  },
  {
    question: "Seorang laki-laki berusia 55 tahun dibawa ke IGD dengan keluhan mata kuning serta badan terasa letih dan lesu. Pasien memiliki riwayat GGK dan sering mendapatkan transfusi darah. HBsAg negatif, anti HCV positif. Apakah diagnosis pasien ini?",
    options: ["Hepatitis B kronis", "Hepatitis C", "Kolesistitis", "Kolelitiasis", "Ca kaput pankreas"],
    answer: "Hepatitis C"
  },
  {
    question: "Seorang ibu berusia 55 tahun datang dengan keluhan nyeri ulu hati berlangsung 1 minggu, terutama malam hari. Antimuntah yang bisa digunakan adalah:",
    options: ["Metoclopramide", "Cimetidine", "Metronidazole", "Tetracycline", "Lansoprazole"],
    answer: "Metoclopramide"
  },
  {
    question: "Penghubung cavum oris dan esofagus adalah:",
    options: ["Faring", "Laring", "Duktus", "Trakea", "Lambung"],
    answer: "Faring"
  },
  {
    question: "Gambaran Koplik's spot yang ditemukan pada daerah mulut merupakan cermin dari penyakit:",
    options: ["Diabetes", "Tifus abdominalis", "Leukemia", "Defisiensi besi", "Campak"],
    answer: "Campak"
  },
  {
    question: "Kelenjar saliva memproduksi air liur dalam satu hari sebanyak:",
    options: ["1,3 liter", "3 liter", "5 liter", "4 liter", "10 liter"],
    answer: "1,3 liter"
  },
  {
    question: "Seorang wanita berusia 55 tahun datang dengan keluhan nyeri abdomen dan kotoran berdarah dengan diare. Pemeriksaan kolonoskopi menunjukkan peradangan pada beberapa tempat di kolon. Pemberian obat infliximab berfungsi sebagai:",
    options: ["Antibiotik", "Diberikan peroral", "Anti TNF alpha", "Antidiare", "Bersifat spasmodik"],
    answer: "Anti TNF alpha"
  },
  {
    question: "Reabsorbsi air, garam, dan proses pemadatan kimus terjadi di:",
    options: ["Duodenum", "Jejunum", "Ileum", "Kolon", "Rektum"],
    answer: "Kolon"
  },
  {
    question: "Seorang perempuan umur 39 tahun datang dengan keluhan BAB hitam seperti aspal sejak 3 hari yang lalu. Disertai nyeri ulu hati yang memberat setelah makan. Pasien mempunyai riwayat mengkonsumsi tablet diklofenak natrium dan riwayat sakit maag. Apakah diagnosis pada kasus diatas?",
    options: ["Tukak gaster", "Tukak duodenum", "Varises esofagus", "Gastritis", "Pankreatitis"],
    answer: "Tukak gaster"
  },
  {
    question: "Pada pemeriksaan histopatologi dari hasil biopsi bagian antrum lambung dengan teknik pewarnaan steiner silver stain didapatkan hasil positif menunjukkan organisme:",
    options: ["Enterotoxigenic E. coli", "Salmonella typhi", "Helicobacter pylori", "Shigella sp", "Enteroinvasive E. coli"],
    answer: "Helicobacter pylori"
  },
  {
    question: "Diagnostik Gall Bladder Stone efektif 90-95%:",
    options: ["USG", "Fungsi hati dan serum amilase", "Cholangiogram", "X-ray", "CT scan"],
    answer: "USG"
  },
  {
    question: "Seorang wanita usia 37 tahun bekerja sebagai marketing dengan keluhan sakit bagian perut selama 8 bulan disertai diare dan kadang kesulitan BAB. Sudah dilakukan operasi usus buntu, endoskopi dan kolonoskopi dengan hasil normal. Vital sign dalam batas normal. Epigastric pain (+). Apakah tatalaksana yang tepat untuk kasus diatas?",
    options: ["Berdasarkan gejala", "Atasi infeksi", "Operasi", "Atasi psikosomatis", "Atasi depresi"],
    answer: "Berdasarkan gejala"
  },
  {
    question: "Seorang laki-laki berusia 80 tahun didiagnosa karsinoma ulseratif pada kulit skrotum dekstra. Grup kelenjar manakah yang pertama kali akan menerima sel-sel metastasis dari karsinoma tersebut?",
    options: ["Iliaka eksterna", "Iliaka interna", "Inguinal superfisialis", "Inguinal profunda", "Lumbal (paraaorta)"],
    answer: "Inguinal superfisialis"
  },
  {
    question: "Perubahan sel epitel mukosa lambung penderita gastritis kronis yang dapat menyebabkan terjadinya kanker lambung adalah:",
    options: ["Intestinal atropi", "Intestinal hyperplasia", "Intestinal hipertropi", "Intestinal metaplasia", "Intestinal dysplasia"],
    answer: "Intestinal metaplasia"
  },
  {
    question: "Penyakit Hirschprung pada gambaran radiologi:",
    options: ["Ada multiple air fluid level", "Ada tanda pneumoperitoneum", "Ada herring bone", "Ada coil spring", "Bagian proksimal dilatasi"],
    answer: "Bagian proksimal dilatasi"
  },
  {
    question: "Absorbsi lemak (asam lemak) terjadi pada:",
    options: ["Lambung", "Usus halus", "Kolon descendens", "Kolon sigmoid", "Rektum"],
    answer: "Usus halus"
  },
  {
    question: "Seorang laki-laki berusia 35 tahun datang ke dokter dengan keluhan sakit perut 8 hari yang lalu, disertai mual, nafsu makan berkurang, dan pusing berputar. Dari pemeriksaan lab ditemukan gambar parasit. Penyakit yang disebabkan oleh spesies tersebut ditularkan melalui:",
    options: ["Air", "Makanan", "Droplet", "Tanah", "Udara"],
    answer: "Makanan"
  },
  {
    question: "Komplikasi utama pankreatitis:",
    options: ["Hipotensi, hipovolemik", "DIC", "Atelectasis, pneumonia", "GI bleeding", "Hipoglikemi"],
    answer: "Hipotensi, hipovolemik"
  },
  {
    question: "Stress atau cemas dapat menimbulkan terjadinya:",
    options: [
      "Inhibisi aktivitas saluran cerna bagian bawah (SCBB)",
      "Stimulasi aktivitas SCBB",
      "Stimulasi fungsi motorik SCBB",
      "Stimulasi fungsi motorik SCBA",
      "Relaksasi sfinkter anus"
    ],
    answer: "Stimulasi fungsi motorik SCBA"
  },
  {
    question: "Seorang ibu berusia 55 tahun datang dengan keluhan nyeri ulu hati berlangsung 1 minggu. Pasien dyspepsia ini dapat diterapi dengan menggunakan obat inhibitor H+, K+, ATPase yaitu:",
    options: ["Famotidine", "Lansoprazole", "Metoclopramide", "Domperidone", "Alginate"],
    answer: "Lansoprazole"
  },
  {
    question: "Pengaruh peningkatan aktivitas saraf parasimpatis terhadap kelenjar saliva:",
    options: ["Stimulasi", "Inhibisi", "Menurunkan kadar elektrolit saliva", "Menurunkan kadar air saliva", "Saliva menjadi hipoosmotik"],
    answer: "Stimulasi"
  },
  {
    question: "Organ pencernaan yang tidak mengalami pencernaan secara mekanik maupun kimia adalah:",
    options: ["Mulut", "Duodenum", "Esofagus", "Ileum", "Ventrikel"],
    answer: "Esofagus"
  },
  {
    question: "Hasil pemeriksaan lab Tn. X dengan keluhan badan lemah dan mual-mual sudah 1 tahun adalah bilirubin (total, direk, indirek), SGPT, SGOT, ALP meningkat ringan, AFP dan CEA positif. Kemungkinan diagnosis adalah:",
    options: ["Hepatitis kronik", "Peptic ulcer", "Sirosis hati", "Hepatoma", "GERD"],
    answer: "Hepatoma"
  },
  {
    question: "Penularan virus hepatitis:",
    options: ["ABE fekal oral", "ABC parenteral", "ACG parenteral", "AEG fekal oral", "BCD fekal oral"],
    answer: "ABE fekal oral"
  },
  {
    question: "Apakah yang menjadi kontraindikasi nutrisi enteral?",
    options: ["Ileus obstruktif", "Anoreksia nervosa", "Failure to thrive", "Depresi berat", "Neoplasma"],
    answer: "Ileus obstruktif"
  },
  {
    question: "Seorang anak perempuan berusia 6 tahun tampak lesu dan lemah sejak seminggu ini, tidak nafsu makan, tubuh kurus, dan sebelumnya batuk selama 2 minggu. Dari pemeriksaan lab ditemukan parasit. Penyakit yang disebabkan oleh spesies tersebut ditularkan melalui:",
    options: ["Air", "Makanan", "Droplet", "Tanah", "Udara"],
    answer: "Tanah"
  },
  {
    question: "Tampak pada lapisan mukosa banyak ditemukan nodulus limfatikus dan lapisan submukosa sangat vaskuler. Apakah nama organ tersebut?",
    options: ["Hepar", "Gaster", "Appendiks vermiformis", "Esofagus", "Colon"],
    answer: "Appendiks vermiformis"
  },
  {
    question: "Sintesis protein plasma merupakan salah satu fungsi dari:",
    options: ["Lambung", "Pankreas", "Hati", "Empedu", "Usus halus"],
    answer: "Hati"
  },
  {
    question: "Enzim pencernaan yang dihasilkan oleh usus halus berasal dari:",
    options: ["Peyer's patches", "Sel chief", "Sel T", "Sel kripta intestin", "Sel kripta brush border"],
    answer: "Sel kripta brush border"
  },
  {
    question: "Seorang laki-laki berusia 55 tahun dengan keluhan muntah darah dan BAB berdarah baru dialami sekitar 2 jam yang lalu. Setelah pemeriksaan awal disimpulkan pasien mengalami hipotensi menetap, hematemesis, hematoskezia. Apakah kelainan yang paling tepat pada pasien ini?",
    options: ["Demam tifoid", "Gastritis erosif", "Penyakit hati kronik", "Perdarahan masif akut", "Perdarahan dari hemoroid eksterna"],
    answer: "Perdarahan masif akut"
  },
  {
    question: "Seorang perempuan umur 40 tahun datang ke puskesmas dengan keluhan nyeri mendadak sejak 3 jam yang lalu pada perut kanan atas, hilang timbul disertai mual. Keluhan sering dialami setelah memakan makanan berlemak. Organ apa yang mungkin mengalami kelainan?",
    options: ["Gaster", "Pankreas", "Ren", "Vesica fellea", "Colon transversum"],
    answer: "Vesica fellea"
  },
  {
    question: "Seorang laki-laki berusia 30 tahun dibawa ke UGD RS dengan keluhan nyeri perut kanan bawah sejak 5 jam yang lalu. Diawali nyeri ulu hati. Pada abdomen ditemukan McBurney sign (+), Blumberg sign (+), Psoas sign (+). Kelainan organ manakah yang paling mungkin?",
    options: ["Caecum", "Colon sigmoideum", "Rektum", "Ileum", "Yeyunum"],
    answer: "Caecum"
  },
  {
    question: "Seorang pria berusia 19 tahun datang dengan keluhan mencret. Mencret dengan konsistensi lembek sebanyak 3 kali. Feses terlihat berlendir berdarah. Dari pemeriksaan fisik dicurigai infeksi bakteri. Apakah bakteri yang menginfeksi pasien tersebut?",
    options: ["E. coli", "M. tuberculosis", "S. dysentriae", "C. albicans", "Salmonella"],
    answer: "S. dysentriae"
  },
  {
    question: "Penyebab diare yang paling sering pada anak usia 6 bulan sampai 2 tahun adalah:",
    options: ["Adenovirus", "Rotavirus", "Rhinovirus", "Coronavirus", "Parvovirus"],
    answer: "Rotavirus"
  },
  {
    question: "Tampak tunika mukosa tersusun oleh epitel berlapis pipih tanpa keratinisasi. Apakah nama sediaan tersebut?",
    options: ["Esofagus", "Gaster", "Duodenum", "Jejunum", "Colon"],
    answer: "Esofagus"
  },
  {
    question: "Seorang laki-laki usia 25 tahun dengan keluhan BAB berdarah merah segar sejak 3 hari yang lalu disertai nyeri perut. Pasien didiagnosis dengan Chron's disease. Kebutuhan protein pada pasien diatas adalah?",
    options: ["1 - 1,3 gr/kgBB/hari", "1,3 - 1,5 gr/kgBB/hari", "1,5 - 1,7 gr/kgBB/hari", "1,7 - 1,9 gr/kgBB/hari", "1,9 - 2,1 gr/kgBB/hari"],
    answer: "1,5 - 1,7 gr/kgBB/hari"
  },
  {
    question: "Seorang pria 55 tahun masuk RS dengan muntah darah dan BAB hitam sejak 1 hari yang lalu. Dijumpai adanya spider nevi di dada, asites, eritema palmaris dan ginekomastia. Apakah diagnosis pada pasien diatas?",
    options: ["Sirosis hepatis", "Hepatitis akut", "Hepatitis kronik", "Fatty liver", "Kolelitiasis"],
    answer: "Sirosis hepatis"
  },
  {
    question: "Terjadinya metaplasia epitelium esofagus dari bentuk skuamus menjadi glandular akibat reflux esofagitis kronis disebut sebagai?",
    options: ["Diverticulum esofagus", "Stenosis esofagus", "Barrett's esofagus", "Achalasia", "Varises esofagus"],
    answer: "Barrett's esofagus"
  },
  {
    question: "Seorang pasien laki-laki usia 40 tahun datang dengan keluhan sakit perut, kembung, diare. Dokter mendiagnosa irritable bowel syndrome. Gangguan sistem saluran cerna terjadi pada?",
    options: ["Lambung", "Duodenum", "Yeyunum", "Ileum", "Usus besar"],
    answer: "Usus besar"
  },
  {
    question: "Pemekaran pembuluh darah esofagus akibat bendungan vena porta pada penyakit sirosis hati dikenal dengan?",
    options: ["Akalasia", "Hernia hiatus", "Diverticulum esofagus", "Varises esofagus", "Stenosis esofagus"],
    answer: "Varises esofagus"
  },
  {
    question: "Gambaran radiologi akalasia esofagus:",
    options: ["Dilatasi kardia esofagus", "Dilatasi esofagus di proksimal", "Gambaran mega esofagus", "Dinding esofagus rancu", "Dinding esofagus ulserasi"],
    answer: "Dilatasi esofagus di proksimal"
  },
  {
    question: "Seorang laki-laki berusia 24 tahun dibawa ke IGD dengan penurunan kesadaran dan riwayat kejang 4 jam yang lalu. Pasien pengguna obat-obatan terlarang. Pada pemeriksaan ekstremitas didapatkan kelumpuhan pada ekstremitas inferior. Apakah kemungkinan diagnosis pasien ini?",
    options: ["Botulisme", "Cedera otak", "Cedera tulang belakang", "HIV", "Toxoplasmosis"],
    answer: "Toxoplasmosis"
  },
  {
    question: "Seorang laki-laki berusia 40 tahun datang ke puskesmas dengan keluhan nyeri di bagian anus dan perut bagian bawah. Keluhan disertai dorongan untuk BAB terus menerus, keluar lendir atau darah dari anus. Riwayat sosial: pasien mempunyai pasangan sesama jenis. Apakah diagnosis yang paling mungkin?",
    options: ["Proktitis", "Gastroenteritis", "Appendisitis", "Demam tifoid", "Hemoroid interna"],
    answer: "Proktitis"
  },
  {
    question: "Seorang wanita 47 tahun dibawa ke IGD RS dengan keluhan nyeri ulu hati sejak 3 hari yang lalu. Nyeri seperti ditusuk dan hilang timbul, perut kembung dan mual. Nyeri tekan epigastrium (+). Apakah diagnosis yang paling mungkin?",
    options: ["Hepatitis", "Kolelitiasis", "Gastritis", "Kolestitis", "Appendisitis"],
    answer: "Gastritis"
  },
  {
    question: "Gambaran ulkus peptikum pada foto esofagus-maag-duodenum:",
    options: ["Filling defect", "Air fluid level", "Deformity", "Rigidity", "Additional shadow"],
    answer: "Deformity"
  },
  {
    question: "Seorang wanita 69 tahun datang ke IGD RS dengan keluhan benjolan pada perut kanan yang hilang timbul sejak 15 tahun yang lalu. Benjolan tidak bisa dimasukkan kembali. Finger tip test dilakukan dan teraba di medial jari. Apakah diagnosis yang tepat?",
    options: ["Tumor abdomen", "Lipoma", "Hernia inguinalis", "Abses inguinal", "Appendisitis"],
    answer: "Hernia inguinalis"
  },
  {
    question: "Dugaan penyakit berikut yang memerlukan pemeriksaan kuman H. Pylori adalah:",
    options: ["Hepatitis", "Pankreatitis", "Ulkus peptik (gastric ulcer)", "GERD", "Sirosis hati"],
    answer: "Ulkus peptik (gastric ulcer)"
  },
  {
    question: "Pencernaan lemak dengan enzim lipase dalam sistem pencernaan dimulai pada:",
    options: ["Lambung", "Hati", "Mulut", "Usus duodenum", "Ileum"],
    answer: "Usus duodenum"
  },
  {
    question: "HCl yang dihasilkan berasal dari:",
    options: ["Sel mucus neck", "Sel chief", "Sel parietal", "Sel G", "Sel-sel epitel brush border"],
    answer: "Sel parietal"
  },
  {
    question: "Seorang laki-laki 56 tahun datang dengan keluhan perut membesar, gembung dan tidak nafsu makan selama 2 minggu. Seminggu yang lalu pernah keluar darah dari mulut. Hasil pemeriksaan USG menunjukkan liver cirrhosis dan ascites. Pengobatan terhadap komplikasi perdarahan dapat diberikan:",
    options: ["Somatostatin", "Furosemide", "Spironolakton", "Beta bloker", "Somatostatin dan beta bloker"],
    answer: "Somatostatin dan beta bloker"
  },
  {
    question: "Kelenjar saliva diproduksi oleh kelenjar intrinsik dan ekstrinsik. Kelenjar intrinsik saliva adalah:",
    options: ["Parotid", "Submandibular", "Sublingual", "Kelenjar bukal", "Kelenjar amandel"],
    answer: "Kelenjar bukal"
  },
  {
    question: "Seorang perempuan berusia 17 tahun datang ke IGD RS dengan keluhan kram perut sejak 1 hari yang lalu. Pasien sejak kecil suka minum susu. Sebelumnya pasien minum susu sapi di kafe. Mual serta perut kembung juga dikeluhkan. Abdomen terdapat nyeri tekan. Apakah diagnosis pasien tersebut?",
    options: ["Intoleransi laktosa", "Sprue celiac", "Penyakit Chron", "Pankreatitis", "Dyspepsia"],
    answer: "Intoleransi laktosa"
  },
  {
    question: "Seorang perempuan 55 tahun datang dengan keluhan rasa panas di dada, hilang timbul, selama 4 minggu. Sudah meminum cimetidine dan antasida tapi belum berkurang. Hasil pemeriksaan endoskopi menunjukkan esofagitis. Apakah obat rasional yang diresepkan?",
    options: ["Rabeprazole", "Rabeprazole + domperidone", "Ranitidine", "Bismuth", "Ranitidine + metopramide"],
    answer: "Rabeprazole + domperidone"
  },
  {
    question: "Seorang anak perempuan berusia 6 tahun dibawa ke dokter dengan keluhan lesu dan lemah sejak seminggu. Tidak nafsu makan dan tubuh kurus. Sebelumnya batuk selama 2 minggu. Dari pemeriksaan lab ditemukan parasit. Apakah yang menjadi karakteristik dari spesies tersebut?",
    options: [
      "Cacing betina ekor lurus, memiliki 2 spikula",
      "Cacing betina ekor melingkar, memiliki 2 spikula",
      "Cacing jantan ekor melingkar, memiliki cincin kopulasi",
      "Cacing jantan ekor lurus, memiliki 2 spikula",
      "Cacing betina ekor lurus, memiliki cincin kopulasi"
    ],
    answer: "Cacing jantan ekor melingkar, memiliki cincin kopulasi"
  },
  {
    question: "Dalam tatalaksana diare kronik langkah yang harus didahulukan adalah:",
    options: ["Pemberian antibiotik", "Rehidrasi cairan", "Pemberian nutrisi", "Pemberian zink", "Menegakkan etiologi diare"],
    answer: "Menegakkan etiologi diare"
  },
  {
    question: "Seorang perempuan 50 tahun datang dengan keluhan benjolan di pusar sejak melahirkan anak ke-5, 10 tahun yang lalu. Benjolan tidak dapat masuk kembali dan terasa nyeri. Finger test (-). Apakah diagnosis yang tepat?",
    options: ["Hernia umbilikalis", "Hernia inguinalis", "Hernia femoralis", "Hernia omentum", "Hernia inkarserata"],
    answer: "Hernia inkarserata"
  },
  {
    question: "Perbedaan organik antara inflammatory bowel disease (IBD) dan irritable bowel syndrome (IBS):",
    options: [
      "Adanya gangguan psikosomatis",
      "Adanya gangguan infeksi",
      "Adanya pemberian antibiotika yang berlebihan",
      "Banyak lesi pada dinding saluran cerna",
      "Komplikasi kanker pada saluran cerna"
    ],
    answer: "Banyak lesi pada dinding saluran cerna"
  },
  {
    question: "Gambaran varises esofagus pada esofagogram:",
    options: ["Filling defect", "Kerancuan mukosa", "Cobble stone", "Herring bone", "Air fluid level"],
    answer: "Filling defect"
  },
  {
    question: "Seorang laki-laki berusia 45 tahun datang ke poli RS dengan keluhan benjolan di anus sejak 1 minggu. Benjolan keluar terlebih dahulu sebelum kotoran keluar saat BAB. Disertai darah segar yang menetes setelah feses. Benjolan dapat masuk secara spontan. Apa diagnosis yang paling mungkin pada pasien?",
    options: ["Prolapse rekti", "Hemoroid grade 3-4", "Hemoroid grade 1-2", "Abses peri anal", "Fistula peri anal"],
    answer: "Hemoroid grade 1-2"
  },
  {
    question: "Seorang perempuan umur 35 tahun datang dengan keluhan perut sering gembung dan makan cepat terasa penuh sudah sekitar 4 bulan. Pola BAB normal, pemeriksaan lab dan USG abdomen normal. Apakah diagnosis pada kasus diatas?",
    options: ["Dyspepsia", "Disfagia", "Odynophagia", "GERD", "IBS"],
    answer: "Dyspepsia"
  },
  {
    question: "Petanda serologi virus hepatitis berikut yang menyatakan kekebalan atau imunologi terhadap infeksi virus hepatitis B adalah:",
    options: ["HBsAg", "Anti HBs", "Anti HBc IgM", "HBeAg", "HBV DNA"],
    answer: "Anti HBs"
  },
  {
    question: "Seorang perempuan umur 44 tahun mengeluh sakit perut kanan atas, tanpa disertai demam. Pemeriksaan fisik: vital sign normal, perut kembung, lunak, nyeri tekan perut kanan atas. Lab: Hb 12,5 gr/dl, leukosit 8000, kolesterol 280 mg/dl. Apakah diagnosis kasus tersebut?",
    options: ["Gastritis", "Kolelitiasis", "Kolesistitis", "Hepatitis", "Pankreatitis"],
    answer: "Kolelitiasis"
  },
  {
    question: "Untuk melindungi tubuh dari berbagai MO dan bakteri patogen yang masuk melalui mulut, lambung menghasilkan:",
    options: ["Enzim pepsinogen", "HCl", "Lipase", "B12", "Intrinsic factor"],
    answer: "HCl"
  },
  {
    question: "Seorang bayi laki-laki berusia 5 minggu datang berobat diantar ibunya. Dikeluhkan bayi sangat rewel, badan mengurus sejak lahir, tampak perut membuncit, kulit tangan memerah-merah dan sering muntah. Ibu sebelum kehamilan pernah dirawat inap karena infeksi virus. Apakah jenis virus yang menginfeksi anak tersebut?",
    options: ["HEV", "HDV", "HCV", "HBV", "HAV"],
    answer: "HBV"
  },
  {
    question: "Enzim ptyalin yang dihasilkan di kelenjar saliva memerlukan substrat:",
    options: ["Protein", "Lemak", "Karbohidrat", "Mineral", "Vitamin"],
    answer: "Karbohidrat"
  },
  {
    question: "Seorang pria berusia 19 tahun datang dengan keluhan mual-mual sejak sebulan ini. Sering demam dan nyeri otot. Pada pemeriksaan fisik sklera menguning, hati membesar, nyeri tekan abdomen, limfa membesar disertai adenopati pada leher. Apakah jenis virus yang paling memungkinkan menginfeksi pasien tersebut?",
    options: ["HAV", "HBV", "HCV", "HDV", "HEV"],
    answer: "HAV"
  },
  {
    question: "Seorang laki-laki usia 46 tahun datang ke puskesmas dengan keluhan nyeri ulu hati disertai gembung. Merasa penuh bila makan sedikit. Keluhan sering kambuh dan berkurang bila sering makan. Apakah diagnosis yang tepat untuk kasus diatas?",
    options: ["Dispepsia fungsional", "Dispepsia tipe ulcer", "Dispepsia tipe dismotilitas", "Dispepsia unspesifik", "Irritable bowel syndrome"],
    answer: "Dispepsia tipe ulcer"
  },
  {
    question: "Stenosis pilorus hipertrofi pada gambaran radiologi:",
    options: ["Polip di pilorus", "Murphy sign", "Doughnut sign", "Deformity", "Rigidity"],
    answer: "Doughnut sign"
  },
  {
    question: "Pasien laki-laki, umur 18 tahun datang ke RS dengan keluhan lemas, urin berwarna gelap, mata kuning. Dokter mendiagnosa dengan jaundice. Pasien ini mengalami gangguan pada organ:",
    options: ["Lambung", "Esofagus", "Hati", "Pankreas", "Usus"],
    answer: "Hati"
  },
  {
    question: "Seorang laki-laki, usia 15 tahun datang dengan keluhan nyeri perut kanan bawah. Dokter mendiagnosa dengan appendisitis akut. Appendiks adalah usus buntu yang melekat pada:",
    options: ["Caecum", "Duodenum", "Yeyunum", "Ileum", "Rektum"],
    answer: "Caecum"
  },
  {
    question: "Seorang bayi laki-laki usia 4 bulan datang ke UGD bagian anak dengan diare yang encer, tidak berdarah sejak 3 hari yang lalu. Juga mengalami muntah dan demam. Pada pemeriksaan fisik tampak lemah, rewel dan sangat haus. Mata dan fontanel cekung, kulit lambat kembali pada cubitan. BB 5 kg, TD 90/50 mmHg, detak jantung 170x/menit. Apakah yang paling mungkin?",
    options: [
      "Diare akut tanpa dehidrasi",
      "Diare akut dehidrasi ringan sedang",
      "Diare akut dehidrasi berat",
      "Diare akut syok hipovolemik",
      "Diare akut syok septik"
    ],
    answer: "Diare akut dehidrasi berat"
  },
  {
    question: "Seorang perempuan 50 tahun dibawa ke IGD RS dengan keluhan nyeri perut kanan atas sejak 4 jam yang lalu. Nyeri menjalar ke tulang belikat kanan. Murphys sign positif. Leukosit 14.500/mm3. Apakah kemungkinan diagnosis pada pasien ini?",
    options: ["Kolesistitis", "Gastritis", "Ulkus peptikum", "GERD", "Angina pektoris"],
    answer: "Kolesistitis"
  },
  {
    question: "Seorang laki-laki berusia 40 tahun datang dengan keluhan bercak putih di bagian bawah lidah sejak 1 minggu. Bercak tidak terasa nyeri. Riwayat merokok selama 20 tahun. Pada pemeriksaan fisik ditemukan plak putih tidak bisa diangkat. Apakah diagnosis yang tepat?",
    options: ["Ulkus apthosa", "Stomatitis jamur", "Karsinoma sel skuamosa", "Oral trush", "Leukoplakia"],
    answer: "Leukoplakia"
  },
  {
    question: "Seorang pasien berumur 45 tahun datang dengan keluhan tidak selera makan, mual dan muntah. Berat badan berkurang 1 kg dalam sebulan. IMT 23 kg/m2. Pasien tidak memerlukan perawatan khusus. Riwayat penyakit: kanker dan sedang dalam pengobatan. Manakah yang paling tepat diberikan bagi pasien ini?",
    options: ["Probiotik", "Parenteral nutrition", "Total parenteral nutrition", "Partial parenteral nutrition", "Enteral nutrition formula komersial"],
    answer: "Enteral nutrition formula komersial"
  },
  {
    question: "Seorang wanita, usia 37 tahun bekerja sebagai marketing dengan keluhan sakit bagian perut selama 8 bulan. Sudah dilakukan operasi, endoskopi, dan kolonoskopi dengan hasil normal. Apakah diagnosis yang tepat untuk kasus diatas?",
    options: ["Irritable bowel syndrome (IBS)", "Dyspepsia tipe fungsional", "Inflammatory bowel disease", "Crohn's disease", "Ulcerative colitis"],
    answer: "Irritable bowel syndrome (IBS)"
  },
  {
    question: "Seorang bayi laki-laki berusia 8 bulan dengan keluhan muntah 20 kali sehari, BAB berdarah hitam bercampur lendir, perut membesar dan keras. Pada pemeriksaan radiologi abdomen dijumpai coil spring dan tampak air fluid level. Apa diagnosa yang paling mungkin?",
    options: ["Invaginasi", "Hirschprung disease", "Ileus paralitik", "Enterocolitis nekrotikans", "Gastroenteritis"],
    answer: "Invaginasi"
  },
  {
    question: "Seorang laki-laki berusia 60 tahun datang ke poli RS dengan keluhan massa yang keluar dari anus sejak 8 tahun yang lalu. Massa semakin besar dan tidak masuk setelah BAB. Pemeriksaan rektal menunjukkan massa dari anus dengan panjang 2,5 cm, permukaan merah mengkilap dan lembab. Apa diagnosa yang paling mungkin?",
    options: ["Prolapse rekti", "Hemoroid grade 3-4", "Proktitis", "Intususepsi", "Karsinoma rekti"],
    answer: "Prolapse rekti"
  },
  {
    question: "Enzim gastric lipase yang dihasilkan di lambung memerlukan substrat:",
    options: ["Protein", "Karbohidrat", "Vitamin", "Mineral", "Lemak"],
    answer: "Lemak"
  },

  // ==================== GEH 2020 ====================
  {
    question: "Kalimat bentuk pasif adalah kalimat yang penerapan intonasi dan strukturnya pada:",
    options: [
      "Sepeda balap itu dibeli oleh Andi, atau Sepeda balap itu dibeli Andi",
      "Ibu marah kepada adik, atau Ibu memarahi adik",
      "Dia makan roti, atau Dia memakan roti",
      "Mobil itu jalan dengan cepat, atau Mobil itu berjalan dengan cepat",
      "Umi menendang sepeda dengan kaki, Umi menangis tersedu-sedu"
    ],
    answer: "Sepeda balap itu dibeli oleh Andi, atau Sepeda balap itu dibeli Andi"
  },
  {
    question: "Untuk mendiagnosa adanya ulkus lambung dengan foto esofagus-maag-duodenum, foto akan terlihat adanya:",
    options: ["Additional shadow", "Herring bone", "Coil spring", "Multiple air fluid level", "Filling defect"],
    answer: "Additional shadow"
  },
  {
    question: "Makanan yang dicerna secara menyeluruh dicampur dengan sekresi kelenjar lambung untuk membentuk chyme. Pencampuran ini dilakukan dengan:",
    options: ["Peristaltic wave", "Mixing wave", "Soft wave", "Mechanical wave", "Chemical wave"],
    answer: "Mixing wave"
  },
  {
    question: "Seorang perempuan berusia 30 tahun datang ke praktek dokter dengan rasa tidak enak pada perut bagian kiri. Pada pemeriksaan dijumpai pembesaran dari organ lien. Dimanakah proyeksi normal organ ini secara topografi anatomi?",
    options: [
      "Pada latero-posterior costae 9-10 sinistra",
      "Pada medial costae 6-12",
      "Pada latero-posterior region iliaca sinistra",
      "Pada anterior abdomen region epigastrium",
      "Pada posterior costae 10-12"
    ],
    answer: "Pada latero-posterior costae 9-10 sinistra"
  },
  {
    question: "Kelenjar lambung yang tidak ada pada lambung adalah:",
    options: ["Chief cell", "Goblet cell", "Parietal cell", "Mucous neck cell"],
    answer: "Goblet cell"
  },
  {
    question: "Larutan apa yang dipakai untuk pemeriksaan feses cara Kato dengan modifikasi Katz?",
    options: ["Gentian violet", "Eosin 2%", "Brilliant Cresil Blue (BCB)", "Metilen blue", "KOH 10%"],
    answer: "Eosin 2%"
  },
  {
    question: "Seorang perempuan berusia 50 tahun dirujuk ke poliklinik rumah sakit dengan keluhan jaundice berat. Didiagnosa dengan kanker pankreas. Lokasi kanker pankreas tersebut yang paling mungkin berada pada bagian:",
    options: ["Processus uncinatus", "Cauda", "Ductus pancreatis santorini", "Caput", "Corpus"],
    answer: "Caput"
  },
  {
    question: "Penulisan kata-kata berikut baku dan sesuai EYD adalah:",
    options: ["Telor-iklas-murtat", "Pinsil-izin-ijazah", "Hipotesis-insaf-karier", "Risiko-analisa-azas", "Apotek-jaman-atletik"],
    answer: "Hipotesis-insaf-karier"
  },
  {
    question: "Seorang laki-laki berusia 12 tahun dibawa ibunya ke UGD RS dengan keluhan sakit dan bengkak pada pipi bagian bawah kiri disertai demam sejak 3 hari yang lalu. Pasien didiagnosa dengan peradangan pada kelenjar liur pada daerah pipi bagian bawah. Kelenjar liur manakah yang dimaksud?",
    options: ["Lacrimalis gland", "Parotid gland", "Sublingual gland", "Submandibular gland", "Minor salivary gland"],
    answer: "Parotid gland"
  },
  {
    question: "Efek samping kolon inloop:",
    options: ["Perforasi", "Muntah", "Diare", "Konstipasi", "Mules"],
    answer: "Perforasi"
  },
  {
    question: "Di bawah ini, pemakaian huruf kapital untuk petikan langsung yang benar adalah dalam kalimat:",
    options: [
      "Durian runtuh itulah \"judul\" tulisan ilmiahnya",
      "Aku bertanya padanya, \"Apa yang terjadi denganmu?\"",
      "\"kita tidak bisa tinggal diam!\" Katanya Geram.",
      "\"Kita Harus Pulang Hari Ini Juga!\" sahut Andi",
      "Gadis itu menatapnya dengan tajam, \"kenapa kau tak jujur dari awal!\""
    ],
    answer: "Aku bertanya padanya, \"Apa yang terjadi denganmu?\""
  },
  {
    question: "Komplikasi cholangiocarcinoma disebabkan oleh infeksi kronis dari spesies:",
    options: ["Taenia solium", "Schistosoma haematobium", "Opisthorchis viverrini", "Taenia saginata", "Ascaris lumbricoides"],
    answer: "Opisthorchis viverrini"
  },
  {
    question: "Kernikterus paling berhubungan dengan:",
    options: ["Haptoglobin", "Bilirubin total", "Bilirubin terkonjugasi", "Hemoglobin", "Bilirubin tidak terkonjugasi"],
    answer: "Bilirubin tidak terkonjugasi"
  },
  {
    question: "Penyebab ikterus pada defisiensi enzim G6PD:",
    options: ["Insufisiensi", "Defek konjugasi", "Penurunan uptake", "Peningkatan produksi", "Sirkulasi enterohepatik meningkat"],
    answer: "Peningkatan produksi"
  },
  {
    question: "Seorang wanita 35 tahun dibawa suaminya ke IGD dengan keluhan nyeri uluhati, mual, dan muntah sejak 2 hari ini. Dari anamnesa pasien sering terlambat makan. Auskultasi dijumpai peningkatan peristaltik. Apa kemungkinan diagnosa?",
    options: ["Pankreatitis", "Gastritis", "Hepatitis", "Apendisitis", "Batu empedu"],
    answer: "Gastritis"
  },
  {
    question: "Peringatan Hardiknas di sekolah dilaksanakan dengan sederhana. Kata Hardiknas tergolong bentuk yang:",
    options: ["Akronim", "Homonim", "Anonim", "Antonim", "Singkatan"],
    answer: "Akronim"
  },
  {
    question: "Wanita 20 tahun mengeluh badan kuning, lemas, mual, muntah, kadar bilirubin meningkat, IgM anti HAV (-), HbsAG (+), Anti HCV (-). Penyebab kuning pada pasien tersebut:",
    options: ["Hepatitis E virus", "Hepatitis B virus", "Hepatitis A virus", "Hepatitis D virus", "Hepatitis C virus"],
    answer: "Hepatitis B virus"
  },
  {
    question: "Larva yang keluar dari telur infeksius, menembus dinding usus halus dan memasuki aliran darah vena melalui vena porta hati untuk selanjutnya beredar menuju jantung. Paru-paru lalu menembus kapiler masuk ke dalam alveoli. Masa migrasi larva berlangsung sekitar 15 hari. Keadaan ini disebut:",
    options: ["Sindrome Loeffler", "Sindrome Larva Migrant", "ISPA", "Bronkitis", "Cutaneus Larva Migrant"],
    answer: "Cutaneus Larva Migrant"
  },
  {
    question: "Lansoprazole dan Omeprazole adalah pilihan obat terapi kombinasi untuk infeksi Helicobacter pylori dari golongan:",
    options: ["Agen anti muskarinik", "PPI", "Cabenoxolone", "Antagonis reseptor H2", "Sucralfate"],
    answer: "PPI"
  },
  {
    question: "Pria datang ke puskesmas dengan keluhan nyeri uluhati. Pasien selama ini memiliki kadar gula darah yang tinggi. Organ yang bermasalah pada pasien ini memiliki fungsi endokrin dan eksokrin. Organ yang dimaksud adalah:",
    options: ["Lambung", "Hati", "Pankreas", "Kantong empedu", "Usus halus"],
    answer: "Pankreas"
  },
  {
    question: "Pria 31 tahun datang berobat ke IGD dengan keluhan demam sejak 3 hari lalu. Dicurigai pasien menderita demam tifoid. Diperlukan pemeriksaan kultur gal. Apakah spesimen yang diperlukan?",
    options: [
      "Darah, apusan kulit dan feses",
      "Urin dan feses",
      "Darah dan urin",
      "Darah dan feses",
      "Darah, feses, dan urin"
    ],
    answer: "Darah, feses, dan urin"
  },
  {
    question: "Penggunaan kata depan 'daripada' yang benar adalah:",
    options: [
      "Daripada mati lebih baik menyerah",
      "Hamburger terbuat daripada sayuran dan buah",
      "Meja tulis ini terbuat daripada kayu jati",
      "Sate Blora didatangkan dari Surabaya",
      "Manusia hanya hidup daripada kasih Tuhan"
    ],
    answer: "Daripada mati lebih baik menyerah"
  },
  {
    question: "Bayi C lahir dari ibu primigravida dengan usia kehamilan cukup bulan dan BL 2700 gram, langsung menangis. Pada hari ke-4, dijumpai bayi menjadi kuning dan semakin meluas hingga kepala dan dada. Kadar bilirubin total 7 mg/dL. Keadaan bayi sadar penuh, menangis kuat, gerakan aktif, menyusu kuat. Tatalaksana yang perlu diberikan adalah:",
    options: ["Observasi dan hidrasi", "Terapi sinar biru", "Transfusi tukar", "Terapi sinar kuning", "Plasmapheresis"],
    answer: "Observasi dan hidrasi"
  },
  {
    question: "Pada proses aktif absorbsi dengan menggunakan energi dalam bentuk ATP, nutrisi yang menggunakan mekanisme ini adalah:",
    options: ["Vitamin", "Lemak", "Glukosa", "Mineral", "Karbohidrat"],
    answer: "Glukosa"
  },
  {
    question: "Seorang anak cewe umur 8 bulan BB 10 kg dibawa ibunya karena muntah 24 jam. Bayi mula mengeluarkan tinja lunak dan sejak itu tidak pernah buang air besar. Bayi mengalami episode menjerit berulang dan gelisah. Suhu 39°C. Massa teraba kira-kira 2x5 cm terletak pada kuadran kanan atas. Apabila pasien bisa diinfus berapakah jumlah cairan yang diberikan?",
    options: [
      "Cairan aminoleban 100cc/jam",
      "Cairan dekstrose 5% 150 cc/jam",
      "Cairan ringer laktat 190 cc/jam",
      "Cairan KCl 10 cc/jam",
      "Cairan Aminofuchsin 100 cc/jam"
    ],
    answer: "Cairan ringer laktat 190 cc/jam"
  },
  {
    question: "Seorang pria 25 tahun datang dengan keluhan kesulitan defekasi karena tinja mengeras, akibat otot polos lumpuh dan gangguan refleks defekasi. Terapi yang diberikan adalah:",
    options: ["Laksatif", "Papaverine", "Anti motilitas", "Clidinium", "Antispasmodik"],
    answer: "Laksatif"
  },
  {
    question: "Seorang ibu membawa anaknya berumur 7 tahun ke puskesmas. Anak menderita demam tinggi, batuk ringan dan diare tanpa muntah. Anak kelihatan kurus, pucat dan perut buncit. Pada pemeriksaan feses anak ditemukan telur cacing segmented ovum with 4 blastomers. Dugaan itu adalah telur cacing apa?",
    options: ["Taenia saginata", "Strongyloides stercoralis", "Ascaris lumbricoides", "Trichuris trichiura", "Ancylostoma duodenale"],
    answer: "Ancylostoma duodenale"
  },
  {
    question: "Garam empedu adalah molekul amfipatik yang terdiri dari kepala polar dan ekor nonpolar. Ekor nonpolar memposisikan diri di sekitar lemak dengan kepala kutub di sebelah cairan berair di lumen. Struktur ini disebut:",
    options: ["Empedu", "Micelle", "Asam lemak", "Emulsi", "Hepatosit"],
    answer: "Micelle"
  },
  {
    question: "Anak perempuan 3 tahun ke RS dengan keluhan muntah darah, seluruh tubuh menguning dan perut membesar. Pemeriksaan penunjang didapati HBsAG (+). Hepatosit dapat mengeluarkan gula dari darah dan menyimpannya dalam bentuk:",
    options: ["Fruktosa", "Laktosa", "Glukosa", "Karbohidrat", "Glikogen"],
    answer: "Glikogen"
  },
  {
    question: "Pasien perempuan, usia 45 tahun, dibawa ke IGD dengan keluhan muntah setiap kali selesai makan. Awalnya pasien kesulitan menelan dan hanya bisa mengkonsumsi bubur cair. Pasien mengeluh nyeri di bagian dada dan penurunan berat badan dalam 1 tahun terakhir. Penatalaksanaan kasus diatas adalah?",
    options: ["Operasi", "Stop intake oral", "Pasang NGT", "Endoskopi", "Medikamentosa PPI"],
    answer: "Medikamentosa PPI"
  },
  {
    question: "Seorang laki-laki berusia 22 tahun datang berobat ke IGD dengan keluhan mencret. Dari anamnesa dan pemeriksaan fisik dicurigai terjadi infeksi Escherichia coli. Berapa suhu inkubator untuk pembiakan sampel pasien tersebut?",
    options: ["37°C", "10°C", "5°C", "45°C", "30°C-35°C"],
    answer: "37°C"
  },
  {
    question: "Mayoritas pencernaan trigliserida terjadi di:",
    options: ["Lambung", "Usus kecil", "Kolon", "Mulut", "Hati"],
    answer: "Usus kecil"
  },
  {
    question: "Salah satu fungsi usus besar adalah untuk mensintesis zat seperti:",
    options: ["Vitamin B12", "Vitamin E", "Asam lemak", "Vitamin B", "Bukan dari salah satu diatas"],
    answer: "Vitamin B12"
  },
  {
    question: "Pemeriksaan gold standar penunjang untuk alergi makanan adalah:",
    options: ["RAST", "Uji cukit kulit", "DBPCFC", "Radionuklir", "Prick test"],
    answer: "DBPCFC"
  },
  {
    question: "Seorang wanita usia 45 tahun dibawa ke IGD dengan keluhan perut membuncit, mual, muntah. Dari hasil pemeriksaan dijumpai Spider nevi (+), palmar eritema (+). Dari anamnesa dijumpai riwayat Hepatitis B (+). Apakah kemungkinan diagnosisnya?",
    options: ["Sirosis hepatitis", "Gastritis", "Apendisitis", "Dispepsia"],
    answer: "Sirosis hepatitis"
  },
  {
    question: "Penyebab ikterus pada bayi prematur:",
    options: ["Insufisiensi", "Penurunan intake", "Sirkulasi enterohepatik meningkat", "Peningkatan produksi", "Defek transport"],
    answer: "Sirkulasi enterohepatik meningkat"
  },
  {
    question: "Penulisan gelar akademik yang benar, terdapat pada:",
    options: [
      "Dr. Marintan SH M.Hum.",
      "dr. Serefina, S.H. M. Hum.",
      "dr. Marzuki, SH, Mhum.",
      "Dr. Marintan, S.H., M. Hum.",
      "Dr. Darwis, SH. M. Hum."
    ],
    answer: "Dr. Marintan, S.H., M. Hum."
  },
  {
    question: "Seorang anak perempuan umur 8 bulan berat badan 10 kg dibawa ibu karena muntah 24 jam. Massa teraba kira-kira 2x5 cm terletak pada kuadran kanan atas. Semua tes diperoleh normal atau tidak bersifat diagnostik. Sekarang anda harus melakukan:",
    options: [
      "Meminta CT scan abdomen",
      "Mengobservasi anak",
      "Melakukan pemeriksaan barium enema",
      "Memberikan ampisilin dan klindamisin",
      "Melakukan eksplorasi laparotomi"
    ],
    answer: "Melakukan pemeriksaan barium enema"
  },
  {
    question: "Seorang anak perempuan umur 8 bulan berat badan 10 kg dibawa ibu karena muntah 24 jam. Massa teraba kira-kira 2x5 cm terletak pada kuadran kanan atas. Tes diagnostik yang sesuai dilakukan segera meliputi hal di bawah ini KECUALI:",
    options: [
      "Serum kreatinin dan nitrogen urea darah",
      "Foto polos abdomen posisi erect",
      "Hitung darah",
      "Elektrolit serum",
      "CT scan hati dan limpa"
    ],
    answer: "CT scan hati dan limpa"
  },
  {
    question: "Seorang anak laki-laki berusia 13 tahun datang berobat dengan keluhan BAB berdarah. Dicurigai infeksi bakteri Shigella dysentriae. Berapa lama masa inkubasi infeksi bakteri ini?",
    options: ["6 bulan", "14 hari", "7-10 hari", "24 jam", "1-3 hari"],
    answer: "1-3 hari"
  },
  {
    question: "Seorang laki 30 tahun, hasil pemeriksaan HBs Ag (+). Kakek meninggal karena sirosis. Kakak meninggal karena kanker hati. Pemeriksaan apa untuk memastikan replikasi virus?",
    options: ["Anti HBe", "Anti HBs", "HBc Ag", "HBe Ag", "Anti HBc"],
    answer: "HBe Ag"
  },
  {
    question: "Seorang wanita berusia 32 tahun datang berobat dengan keluhan mencret. Defekasi encer sedikit berampas dialami lebih dari 6-7 kali dalam sehari. TD 90/60 mmHg, Nadi 86x/menit, suhu tubuh 39,1°C. Untuk mengetahui penyebab diare, apakah sampel yang paling tepat diperiksa?",
    options: ["Air minum", "Urine", "Darah", "Apusan anus", "Tinja/feses"],
    answer: "Tinja/feses"
  },
  {
    question: "Obat golongan opioid agonis sintetis yang memiliki efek antidiare dengan menstimulasi reseptor mikro-opioid yang berada pada otot sirkular usus adalah:",
    options: ["Motilium", "Lactobacillus", "Hyoscine", "Attapulgit", "Loperamid"],
    answer: "Loperamid"
  },
  {
    question: "Ejaan resmi di persada Nusantara/Indonesia tahun 1901, didominasi bahasa:",
    options: ["Melayu", "Belanda", "China", "Daerah", "Indonesia"],
    answer: "Belanda"
  },
  {
    question: "Pasien perempuan, usia 45 tahun, dibawa ke IGD dengan keluhan muntah setiap kali habis makan. Awalnya pasien kesulitan menelan dan hanya bisa mengkonsumsi bubur cair. Pasien mengeluh nyeri di bagian dada dan penurunan berat badan dalam 1 tahun terakhir. Apakah diagnosa yang paling mungkin?",
    options: ["Akalasia esofagus", "Gastritis", "Pankreatitis kronis", "Pankreatitis akut", "Dispepsia"],
    answer: "Akalasia esofagus"
  },
  {
    question: "Seorang laki-laki berusia 60 tahun dibawa ke puskesmas dengan keluhan mata kuning serta badan terasa lemah dan lesu. Pasien memiliki riwayat gagal ginjal kronis. Empat jenis sel sekretori epitel usus berkontribusi pada proses pencernaan. Tiga dari jenis sel ini menghasilkan jus usus. Salah satu dari tiga sel ini adalah:",
    options: ["Sel enteroendokrin", "Sel parietal", "Sel chief", "Sel G", "Sel mucus leher"],
    answer: "Sel enteroendokrin"
  },
  {
    question: "Seorang anak laki-laki berusia 2 tahun dibawa ibunya ke dokter dengan keluhan sering buang air besar sejak 2 hari yang lalu. Pasien diberi susu formula. Ini untuk kedua kalinya pasien mengalami hal yang sama. Pada pemeriksaan tinja diperoleh konsistensi cair, berbuih, berbau asam, namun tidak berdarah dan tidak berlendir. Apakah diagnosis yang paling mungkin?",
    options: ["Penyakit Crohn", "Intoleransi makanan", "Gastroenteritis", "Kolitis ulseratif", "Amoebiasis"],
    answer: "Intoleransi makanan"
  },
  {
    question: "Menelan terdiri dari tiga fase, yaitu:",
    options: [
      "Fase oral, fase faring dan fase esofagus",
      "Fase sekresi, fase laring, dan fase faring",
      "Fase oral, fase laring, dan fase esofagus",
      "Fase faring, fase esofagus, dan fase lambung",
      "Fase oral, fase esofagus, dan fase lambung"
    ],
    answer: "Fase oral, fase faring dan fase esofagus"
  },
  {
    question: "Seorang laki-laki usia 40 tahun dengan keluhan diare sejak beberapa jam yang lalu, sehari bisa 10x. Riwayat demam disangkal. Apakah terapi awal yang diberikan?",
    options: [
      "Loperamid dosis awal 3 mg dilanjutkan 2 mg setelah BAB",
      "Loperamid dosis awal 8 mg dilanjutkan 4 mg setelah BAB",
      "Loperamid dosis awal 4 mg dilanjutkan 2 mg setelah BAB",
      "Loperamid dosis awal 4 mg dilanjutkan 1 mg setelah BAB",
      "Loperamid dosis awal 2 mg dilanjutkan 1 mg setelah BAB"
    ],
    answer: "Loperamid dosis awal 4 mg dilanjutkan 2 mg setelah BAB"
  },
  {
    question: "Otot pada dinding abdomen bagian anterior yang letaknya paling dalam adalah:",
    options: [
      "M. Pyramidalis",
      "M. Obliquus abdominis externus",
      "M. Transversus abdominalis",
      "M. Obliquus abdominis internus",
      "M. Rectus abdominis"
    ],
    answer: "M. Transversus abdominalis"
  },
  {
    question: "Seorang laki-laki berusia 38 tahun datang ke UGD RS dengan keluhan rasa tidak enak di bagian perut. Pemeriksaan fisik dijumpai nyeri tekan pada daerah epigastrium. Setelah pemeriksaan foto rontgen abdomen tampak banyak udara pada lambung. Bagian dari organ lambung manakah yang dimaksud diatas?",
    options: ["Cardia", "Kurvatura major", "Gastro-oesophageal junction", "Fundus", "Kurvatura minor"],
    answer: "Fundus"
  },
  {
    question: "Di bawah ini, pemakaian huruf kapital untuk petikan langsung yang benar adalah:",
    options: [
      "\"Kita Harus Pulang Hari Ini Juga!\", sahut Andi",
      "\"kita tidak bisa tinggal diam!\" Katanya Geram",
      "Rocky Gerung berkata, \"kitab suci adalah mitos\"",
      "Aku bertanya padanya, \"Apakah yang terjadi denganmu?\"",
      "Gadis itu menatapnya dengan tajam, \"kenapa kau tak jujur dari awal!\""
    ],
    answer: "Aku bertanya padanya, \"Apakah yang terjadi denganmu?\""
  },
  {
    question: "Mekanisme aksi menetralisir asam lambung untuk meningkatkan pH lambung dan duodenum, menghambat aktivitas proteolitik peptik jika pH meningkat >4. Adalah mekanisme kerja obat golongan antasida:",
    options: ["Kalsium karbonat", "Pirenzepine", "Alumunium hidroksida", "Manesium hidroksida", "Sodium bikarbonat"],
    answer: "Kalsium karbonat"
  },
  {
    question: "Seorang perempuan usia 25 tahun diantar suaminya ke UGD RS dengan keluhan nyeri perut kanan bawah. Pada awalnya nyeri terasa di ulu hati. Proses dimana pepsinogen mengubah menjadi pepsin secara sendiri adalah:",
    options: ["Autocatalytic effect", "Defaecation effect", "Antianabolic effect", "Peristaltic effect", "Gastrocolic effect"],
    answer: "Autocatalytic effect"
  },
  {
    question: "Pencernaan lemak dengan enzim lipase dalam sistem pencernaan, dimulai pada:",
    options: ["Lambung", "Mulut", "Ileum", "Hati", "Usus duodenum"],
    answer: "Mulut"
  },
  {
    question: "Seorang anak perempuan umur 8 bulan berat badan 10 kg dibawa ibu karena muntah 24 jam. Massa teraba kira-kira 2x5 cm terletak pada kuadran kanan atas. Langkah pertama yang paling sesuai dalam penatalaksanaan pasien ini adalah:",
    options: [
      "Memberikan antibiotika spektrum luas",
      "Melakukan barium enema",
      "Melakukan eksplorasi laparotomi",
      "Melakukan kultur darah dan tinja",
      "Memulai infus intra vena"
    ],
    answer: "Memulai infus intra vena"
  },
  {
    question: "Agen yang melindungi mukosa yang merupakan turunan glycyrrhizic acid sintetis dengan kerja meningkatkan produksi, sekresi dan kepekatan lendir usus adalah:",
    options: ["Bismuth koloid", "Carbenoxolone", "Dicitrate bismuthate", "PPI", "Sucralfate"],
    answer: "Carbenoxolone"
  },
  {
    question: "Penulisan singkatan yang benar dalam surat menyurat untuk EYD adalah:",
    options: ["a.n. (atas nama)", "Dsb. (dan sebagainya)", "U.p. (untuk perhatian)", "U/p (untuk perhatian)", "a/n (atas nama)"],
    answer: "a.n. (atas nama)"
  },
  {
    question: "Seorang anak berumur 7 bulan dibawa oleh ibunya ke UGD RS dengan keluhan anak sering tiba-tiba menangis lalu berhenti sekitar 10 menit disertai muntah dan BAB ada darah lendir. Pemeriksaan USG didapatkan gambaran doughnut sign (+). Apakah diagnosis?",
    options: ["Ileus paralitik", "Intususepsi", "Hirschprung disease", "Atresia jejunum", "Kolik renal"],
    answer: "Intususepsi"
  },
  {
    question: "Seorang laki-laki berusia 45 tahun datang ke puskesmas dengan keluhan nyeri pada ulu hati. Sebagian besar pencernaan kimiawi makromolekul dan penyerapan nutrisi, air, dan elektrolit terjadi di dalam:",
    options: ["Lambung", "Usus kecil", "Usus besar", "Esofagus", "Pankreas"],
    answer: "Usus kecil"
  },
  {
    question: "Seorang pria 20 tahun mengeluh BAK warna kuning sejak 2 hari. Pada pemeriksaan fisik sklera ikterik dan kulit warna kuning. Pemeriksaan lanjutan apa yang diusulkan?",
    options: ["Asam urat", "Kolesterol total dan LDL", "SGOT/SGPT", "Lipase dan amilase", "Ureum/kreatinin"],
    answer: "SGOT/SGPT"
  },
  {
    question: "Obat-obatan yang menghambat efek asetilkolin yang dilepaskan pada ujung post ganglion serabut saraf parasimpatis dan efek relaks sebagai respon terhadap neurotransmitter adalah mekanisme kerja obat:",
    options: ["Lactulac", "Laksatif", "Loperamid", "Antispasmodik", "Anti motilitas"],
    answer: "Antispasmodik"
  },
  {
    question: "Managemen overdosis loperamid adalah dengan suportif care dan pemberian antidot. Antidot yang diberikan merupakan antagonis reseptor opioid. Contoh obatnya:",
    options: ["Amidarone", "Naloxone HCL", "Digoxin", "Verapamil", "Diltiazem"],
    answer: "Naloxone HCL"
  },
  {
    question: "Untuk mendiagnose adanya perforasi usus dengan foto abdomen posisi:",
    options: ["LLD", "Lateral", "Erect", "Supine", "Oblik"],
    answer: "Erect"
  },
  {
    question: "Kalimat efektif harus memiliki keparalelan bentuk. Hal ini terdapat pada kalimat:",
    options: [
      "Kantor menyediakan alat-alat tulis: pensil, pulpen, tip ex, dll.",
      "Ayah membaca koran di beranda, ibu memasak di dapur",
      "Dosen itu lebih muda daripada mahasiswanya",
      "\"Pergi!\" Teriak Ibu Andi, histeris",
      "Tadi malam Nurajijah tidak membyar durian yang dimakannya"
    ],
    answer: "Kantor menyediakan alat-alat tulis: pensil, pulpen, tip ex, dll."
  },
  {
    question: "Pada masa janin ada bagian pembuluh darah pada tali pusat yang berlanjut memasuki hepar dan menuju jantung (ductus venosus aranti). Setelah lahir, maka pembuluh darah tersebut mengalami obliterasi dan menjadi:",
    options: [
      "Porta hepatis",
      "Ductus hepaticus",
      "Ligamentum falciform hepatis",
      "Ligamentum teres hepatis",
      "Ligamentum coronarium hepatis"
    ],
    answer: "Ligamentum teres hepatis"
  },
  {
    question: "Seorang perempuan berusia 45 tahun datang ke UGD RS dengan keluhan sakit dan ada benjolan pada daerah lipat paha. Pada pemeriksaan dijumpai adanya benjolan pada canalis inguinalis. Apakah isi benjolan yang mungkin pada daerah tersebut?",
    options: [
      "Ligamentum laterale",
      "Ligamentum suspensorium",
      "Ligamentum ovary propii",
      "Ligamentum latum",
      "Ligamentum teres uteri"
    ],
    answer: "Ligamentum teres uteri"
  },
  {
    question: "Ikterus yang berkembang cepat setelah usia 48 jam, kemungkinan diagnosis adalah:",
    options: [
      "Staphylococcal skin scalded",
      "Inkompatibilitas ABO",
      "Sepsis",
      "Inkompatibilitas rhesus",
      "Spherositosis"
    ],
    answer: "Inkompatibilitas ABO"
  },
  {
    question: "Seorang ibu membawa anaknya yang berumur 7 tahun ke Puskesmas. Anak menderita demam tinggi, batuk-batuk ringan dan diare tanpa muntah. Anak kelihatan kurus, pucat dan perut buncit. T 38°C, RR 20x/i. Apa diagnosa anak tersebut?",
    options: ["Demam tifoid", "Gangguan gizi berat", "Gangguan pencernaan berat", "Demam dengue", "Kecacingan"],
    answer: "Kecacingan"
  },
  {
    question: "Seorang bayi laki-laki usia 2 hari mengalami kuning seluruh tubuh 30 jam setelah lahir. Saat ini bayi mengonsumsi ASI. Bilirubin total 15.5. Rencana penatalaksanaan yang sesuai adalah:",
    options: [
      "Observasi 1x24 jam",
      "Transfusi tukar",
      "Fototerapi",
      "Pemberian cairan Dextrose 5%",
      "Ganti ASI dengan susu formula"
    ],
    answer: "Fototerapi"
  },
  {
    question: "Seorang wanita berusia 35 tahun dibawa suaminya ke IGD RS dengan keluhan nyeri uluhati, mual dan muntah. Dari anamnesa dijumpai pasien sering terlambat makan. Apakah terapi yang tepat untuk pasien tersebut?",
    options: ["Deksametasone", "Kortikosteroid", "Pilihan PPI, Antasida", "Methylprednisolon", "Antibiotik"],
    answer: "Pilihan PPI, Antasida"
  },
  {
    question: "Kelenjar saliva memproduksi air liur dalam 1 hari sebanyak:",
    options: ["10 L", "1,5 L", "3 L", "5 L", "4 L"],
    answer: "1,5 L"
  },
  {
    question: "Perbedaan breast milk jaundice dengan breast feeding jaundice:",
    options: [
      "Breast milk jaundice merupakan abnormalitas",
      "Breast milk jaundice terjadi karena intake berkurang",
      "Breast feeding jaundice terjadi karena intake berlebihan",
      "Keduanya merupakan fisiologis",
      "Breast feeding jaundice merupakan abnormalitas"
    ],
    answer: "Breast milk jaundice merupakan abnormalitas"
  },
  {
    question: "Gambaran foto barium enema pada karsinoma kolon tampak:",
    options: ["Coil spring", "Additional shadow", "Herring bone", "Multiple air fluid level", "Apple core"],
    answer: "Apple core"
  },
  {
    question: "Seorang bayi dibawa ibunya ke UGD rumah sakit karena adanya benjolan pada bagian perut sejak beberapa jam yang lalu. Pada pemeriksaan diketahui adanya invaginasi pada bagian usus yang bisa menghambat aliran dari arteri mesenterika superior. Apakah yang merupakan cabang dari arteri ini?",
    options: ["A. Colica sinistra", "A. Ileocolica", "A. Gastrica sinistra", "A. Sigmoidea", "A. Linealis"],
    answer: "A. Ileocolica"
  },
  {
    question: "Seorang bayi laki-laki dibawa oleh ibunya ke IGD dengan keluhan diare sebanyak 6 kali sehari. Tinja berwarna kuning, ampas sedikit, berbau asam, lendir (-), darah (-). 2 hari sebelumnya pasien minum susu formula karena ASI tidak cukup. Apakah yang terjadi pada anak ini?",
    options: ["Intoleransi laktosa", "Alergi susu sapi", "Malabsorpsi lemak", "Infeksi rotavirus", "Infeksi bakteri"],
    answer: "Intoleransi laktosa"
  },
  {
    question: "Yang bukan merupakan fungsi HCl adalah:",
    options: [
      "Memecah jaringan ikat dan dinding sel tumbuhan, membantu mencairkan makanan dan membentuk chyme",
      "Mengaktifkan enzim pepsin dan lipase lingual",
      "Mengubah ion besi yang tertelan (Fe3+) menjadi ion besi (Fe2+)",
      "Emulsifikasi lemak",
      "Berkontribusi pada kekebalan bawaan dengan menghancurkan sebagian besar patogen yang tertelan"
    ],
    answer: "Emulsifikasi lemak"
  },
  {
    question: "Fungsi dari hati adalah:",
    options: [
      "Memproduksi empedu",
      "Menyimpan empedu",
      "Mengemulsifikasi lemak",
      "Mencerna lemak",
      "Mengaktifkan pepsinogen"
    ],
    answer: "Memproduksi empedu"
  },
  {
    question: "Seorang laki-laki usia 30 tahun datang ke puskesmas dengan keluhan diare. Diare dialami 6 jam setelah konsumsi seafood. Pasien mengeluh nyeri ulu hati dan ditemukan urtikaria diseluruh tubuh. Dokter mendiagnosis gastroenteritis akut karena alergi. Apakah obat yang tepat?",
    options: [
      "Penghambat pompa proton",
      "Agen antimuskarinik",
      "Lansoprazole",
      "Antagonis H2-reseptor",
      "Prostaglandin sintetik"
    ],
    answer: "Antagonis H2-reseptor"
  },
  {
    question: "Warna feses berwarna coklat karena adanya:",
    options: ["Urobilin", "Bilirubin", "Stercobilinogen", "Urobilinogen", "Stercobilin"],
    answer: "Stercobilin"
  },
  {
    question: "Tanda dini kernikterus meliputi:",
    options: ["Kelemahan dan paralisis", "Malnutrisi", "Bradikardia", "Letargi dan pengisapan jelek", "Diare"],
    answer: "Letargi dan pengisapan jelek"
  },
  {
    question: "Ikterus yang berkembang cepat pada 1 hari setelah lahir, kemungkinan diagnosisnya:",
    options: [
      "Inkompatibilitas rhesus",
      "Ikterus fisiologis",
      "Sepsis azitan lambat",
      "Defisiensi enzim",
      "Toksik epidermal nekrosis"
    ],
    answer: "Inkompatibilitas rhesus"
  },
  {
    question: "Kalimat di bawah ini yang mengandung kata bilangan tingkat ialah:",
    options: [
      "Mengapa mereka berlima menangis tersedu-sedu",
      "Padak dekan duduk di antar bangku kedua",
      "Kedua anak itu tidak dapat menahan emosi",
      "Ia kenal baik dengan keduanya",
      "Kedua bangku itu bagus-bagus"
    ],
    answer: "Padak dekan duduk di antar bangku kedua"
  },
  {
    question: "Penulisan jabatan dan gelar akademik yang benar pada kalimat berikut:",
    options: [
      "Kami ke rumah Camat membayar ipeda rumah",
      "Tadi pagi kami ke rumah Gubernur yang Profesor itu",
      "Ia mendapat penghargaan dari gubernur yang profesor itu",
      "Perguruan tinggi itu dipimpin oleh Gubernur yang Profesor",
      "Siapakah nama Gubernur yang profesor itu?"
    ],
    answer: "Kami ke rumah Camat membayar ipeda rumah"
  },
  {
    question: "Enzim ptyalin yang dihasilkan di kelenjar saliva memerlukan substrat:",
    options: ["Lemak", "Karbohidrat", "Mineral", "Vitamin", "Protein"],
    answer: "Karbohidrat"
  },
  {
    question: "Berikut ini pemakaian tanda petik (\"...\") yang benar adalah:",
    options: [
      "Kata Ani, \"Buku ini bagus untuk remaja\".",
      "Kimigawe adalah nama sebuah \"lagu\" dari jepang",
      "Mari kita berangkat sekarang! \"ajaknya\".",
      "Saya sudah membaca maut dan cinta karta \"Mochtar Lubis\".",
      "\"Kami berlangganan\" harian kompas."
    ],
    answer: "Kata Ani, \"Buku ini bagus untuk remaja\"."
  },
  {
    question: "Seorang bayi laki-laki berusia 12 hari dibawa oleh ibunya ke IGD RS dengan keluhan perut kembung sejak 5 hari. BAB terakhir 4 hari lalu sedikit-sedikit dan warna kehijauan. Ada muntah namun tidak menyemprot. Pada foto polos abdomen didapatkan gambaran 'two bubble'. Apakah diagnosis yang paling tepat?",
    options: ["Stenosis pilorik", "Stenosis duodenum", "Invaginasi", "Stenosis ani", "Divertikel"],
    answer: "Stenosis duodenum"
  },
  {
    question: "Rute ekskresi utama bilirubin pada fetus di dalam uterus adalah:",
    options: [
      "Jalur transplasenta",
      "Degradasi menjadi biliverdin",
      "Melalui ginjal",
      "Reinkorporasi ke dalam hemoglobin",
      "Sekresi hepatik dan penyimpanan di dalam lumen usus"
    ],
    answer: "Jalur transplasenta"
  },

  // ==================== SOAL BLOK GASTRO 2019 ====================
  {
    question: "Seorang perempuan berusia 70 tahun datang ke rumah sakit dengan keluhan nyeri di daerah lambung, mual, anoreksia. Dari hasil pemeriksaan histopatologi tampak pelapis epitel mukosa tatah berlapis sebagian telah mengalami destruksi dengan kelompokan sel-sel yang sudah membesar yang sebagian membentuk kelenjar. Diagnosis pasien:",
    options: ["Lymphoma", "Adenocarcinoma gaster", "Adenoma", "Squamous cell carcinoma", "Hiperplasia polip"],
    answer: "Adenocarcinoma gaster"
  },
  {
    question: "Seorang perempuan umur 44 tahun mengeluh sakit perut kanan atas, hilang timbul, tanpa disertai demam. Sehari sebelumnya pasien mengkonsumsi makanan dari restoran cepat saji. Kolesterol 280 mg/dL. Apakah diagnosis pada kasus di atas?",
    options: ["Hepatitis", "Gastritis", "Kolelitiasis", "Pankreatitis", "Kolesistitis"],
    answer: "Kolelitiasis"
  },
  {
    question: "Seorang perempuan berusia 55 tahun datang dengan keluhan rasa panas di dada, hilang timbul, selama 4 minggu. Sudah minum cimetidine dan antasida tapi belum berkurang. Hasil pemeriksaan endoskopi menunjukkan esofagitis. Untuk meningkatkan sekresi mukus dapat ditambahkan obat:",
    options: ["Domperidone", "Sucralfate", "Metoclopramide", "Alginate", "Antasida"],
    answer: "Sucralfate"
  },
  {
    question: "Seorang laki-laki berusia 63 tahun datang ke puskesmas dengan keluhan sering nyeri abdomen, riwayat sering obstipasi, perut sering kembung. Bila defekasi sering disertai darah segar campur lendir dan terasa nyeri. Pemeriksaan yang dilakukan sebagai langkah awal untuk menegakkan diagnosis adalah:",
    options: ["Angiografi mesenterial", "Kolonoskopi total", "Barium enema double contrast", "Colok dubur", "Foto polos abdomen tegak"],
    answer: "Colok dubur"
  },
  {
    question: "Dugaan penyakit berikut yang memerlukan pemeriksaan kuman Helicobacter pylori, adalah:",
    options: ["GERD", "Sirosis hepatis", "Ulkus peptikum", "Pankreatitis", "Hepatitis"],
    answer: "Ulkus peptikum"
  },
  {
    question: "Akalasia esofagus pada gambaran radiologi:",
    options: ["Dinding esofagus ulserasi", "Dinding esofagus rancu", "Dilatasi kardia esofagus", "Gambaran mega esofagus", "Dilatasi esofagus di proksimal"],
    answer: "Dilatasi esofagus di proksimal"
  },
  {
    question: "Obat H2 receptor antagonist sebaiknya diberikan:",
    options: ["Sebelum makan pagi hari", "Sesudah makan pagi hari", "Sebelum makan malam hari", "Sesudah makan", "Pagi hari"],
    answer: "Sebelum makan malam hari"
  },
  {
    question: "Seorang wanita usia 37 tahun bekerja sebagai marketing dengan keluhan sakit bagian perut sudah 8 bulan. Sudah dilakukan operasi usus buntu, endoskopi dan kolonoskopi dengan hasil normal. Epigastric pain (+). Apakah tatalaksana yang tepat untuk kasus diatas?",
    options: ["Operasi", "Atasi infeksi", "Berdasarkan gejala", "Atasi depresi", "Atasi psikosomatis"],
    answer: "Berdasarkan gejala"
  },
  {
    question: "Seorang anak laki-laki berusia 4 bulan datang ke IGD RS dengan keluhan BAB cair selama 2 hari, frek 4-6x/hari, air > ampas, tinja berbau asam. Gejala timbul sejak anak dikenalkan dengan susu formula sebelumnya anak minum ASI. Diagnosis yang paling mungkin untuk kasus di atas adalah:",
    options: [
      "Diare yang disebabkan oleh Rotavirus",
      "Susu formula tercemar bakteri patogen",
      "Intoleransi laktosa",
      "Konstipasi",
      "Diare sekretori"
    ],
    answer: "Intoleransi laktosa"
  },
  {
    question: "Seorang perempuan berusia 22 tahun datang berobat ke RS dengan keluhan demam. Pemeriksaan laboratorium kultur gal positif. Apakah etiologi diagnosa pasien tersebut?",
    options: ["Streptococcus", "Salmonella typosa", "Escherichia coli", "Mycobacterium", "Pneumokokus"],
    answer: "Salmonella typosa"
  },
  {
    question: "Seorang perempuan 69 tahun datang ke IGD RS dengan keluhan benjolan pada perut kanan bawah yang hilang timbul sejak 15 tahun. Benjolan tidak bisa dimasukkan kembali ke dalam cavum abdominalis. Finger tip test dilakukan dan teraba di medial jari. Apakah diagnosis yang tepat?",
    options: ["Abses inguinal", "Apendisitis", "Hernia inguinalis", "Lipoma", "Tumor abdomen"],
    answer: "Hernia inguinalis"
  },
  {
    question: "Seorang laki-laki berusia 34 tahun datang berobat dengan keluhan mencret bercampur darah. Dicurigai infeksi bakteri yang menyebabkan invasi epitel selaput lendir, mikroabses pada dinding usus besar, nekrosis selaput lendir, ulserasi superfisial, dan pembentukan pseudomembran. Apakah spesies yang menginfeksi pasien tersebut?",
    options: ["Escherichia coli", "Mycobacterium", "Streptokokus", "Salmonella typosa", "Shigella dysenteriae"],
    answer: "Shigella dysenteriae"
  },
  {
    question: "Seorang perempuan umur 35 tahun datang dengan keluhan perut sering kembung dan makan cepat terasa penuh, sudah sekitar 4 bulan. Pola BAB normal, tanda vital normal, nyeri tekan pada epigastrium. Pemeriksaan laboratorium dan USG abdomen normal. Apakah kasus diatas?",
    options: ["Odinofagia", "Dispepsia", "GERD", "Disfagia", "IBS"],
    answer: "Dispepsia"
  },
  {
    question: "Seorang perempuan berusia 35 tahun datang dengan keluhan muntah dan nyeri ulu hati selama 5 hari. Tidak tersedia obat Proton pump inhibitor. Apakah pengobatan yang diberikan dapat berupa:",
    options: ["Ranitidin", "Domperidone", "Antasida + ranitidin", "Antasida tablet", "Domperidone + ranitidin"],
    answer: "Domperidone + ranitidin"
  },
  {
    question: "Gambaran di atas adalah hasil mikroskopis virus yang menginfeksi seorang pria berusia 47 tahun. Apakah khas dari mikroskopis tersebut? (Partikel dua lapis berukuran kira-kira 42 nm)",
    options: [
      "Gambaran bulat inti virus dari HCV",
      "Kapsul berlapis yang menginfeksi dari HAV",
      "Gambaran mikroskopis mutasi DNA dari HBV",
      "Partikel terselubung morfologi HCV",
      "Partikel dua lapis berukuran kira-kira 42 nm yang disebut partikel Dane dari HBV"
    ],
    answer: "Partikel dua lapis berukuran kira-kira 42 nm yang disebut partikel Dane dari HBV"
  },
  {
    question: "Penularan virus hepatitis:",
    options: ["ATG parenteral", "ABC parenteral", "HCG fekal-oral", "BCD fekal-oral", "ABE fekal oral"],
    answer: "ABC parenteral"
  },
  {
    question: "Pada masa janin ada bagian pembuluh darah pada tali pusat yang berlanjut masuk ke hepar dan menuju jantung (duktus venosus aranti). Setelah lahir, maka pembuluh darah tersebut mengalami obliterasi dan menjadi:",
    options: [
      "Ligamentum falciforme hepatis",
      "Porta hepatis",
      "Ligamentum teres hepatis",
      "Duktus hepatikus",
      "Ligamentum coronarium hepatis"
    ],
    answer: "Ligamentum teres hepatis"
  },
  {
    question: "Seorang laki-laki berusia 29 tahun datang berobat dengan keluhan sakit pada perut kanan bawah sejak kemarin. Pada pemeriksaan palpasi dijumpai nyeri tekan pada titik McBurney's. Pada abdomen bagaimanakah yang dapat memberikan gejala nyeri tekan pada pasien tersebut?",
    options: ["Regio iliaca dextra", "Regio iliaca sinistra", "Regio umbilikalis", "Regio epigastrium", "Regio lumbalis dekster"],
    answer: "Regio iliaca dextra"
  },
  {
    question: "Seorang laki-laki berusia 60 tahun datang ke poli RS dengan keluhan massa yang keluar dari anus sejak 8 tahun. Massa semakin besar dan tidak masuk setelah BAB. Permukaan massa merah mengkilap dan lembab. Apakah diagnosis yang paling mungkin?",
    options: ["Karsinoma rekti", "Hemoroid grade 3-4", "Prolaps rekti", "Proktitis", "Intususepsi"],
    answer: "Prolaps rekti"
  },
  {
    question: "Seorang perempuan berusia 55 tahun datang dengan keluhan rasa panas di dada, hilang timbul, selama 4 minggu. Sudah minum cimetidine dan antasida, belum berkurang. Hasil pemeriksaan endoskopi menunjukkan esofagitis. Untuk mencapai penyembuhan penyakit, anda perlu meresepkan obat PPI selama:",
    options: ["3 minggu", "1 minggu", "2 minggu", "5 hari", "4 minggu"],
    answer: "4 minggu"
  },
  {
    question: "Seorang perempuan berusia 20 tahun datang ke RS dengan keluhan nyeri perut, paling berat di ulu hati. Nyeri memberat setelah makan. Pasien didiagnosa dengan ulkus peptikum DD gastritis. Salah satu etiologi gastritis adalah:",
    options: [
      "Asupan tinggi lemak trans dan kolesterol",
      "Diet tinggi serat",
      "Aspirin dan NSAID",
      "Omega 6",
      "Omega 3"
    ],
    answer: "Aspirin dan NSAID"
  },
  {
    question: "Seorang bayi baru lahir dengan berat badan 3000 gram usia 5 jam dengan seluruh badan menguning, bayi malas menghisap, kadar bilirubin 20 mg/dl. Apakah komplikasi berat yang bisa terjadi pada bayi tersebut?",
    options: ["Hipoglikemia", "Hipotermia", "Kernicterus", "Sesak nafas", "BBLR"],
    answer: "Kernicterus"
  },
  {
    question: "Pencernaan lemak dengan enzim lipase dalam sistem pencernaan, dimulai pada:",
    options: ["Usus duodenum", "Hati", "Mulut", "Ileum", "Lambung"],
    answer: "Mulut"
  },
  {
    question: "Fase deglutisi manakah yang melibatkan kontraksi lapisan otot longitudinal muskularis?",
    options: ["Buccal phase", "Voluntary phase", "Pharyngeal phase", "Esophageal phase", "Semua diatas"],
    answer: "Esophageal phase"
  },
  {
    question: "Seorang laki-laki berusia 35 tahun datang ke puskesmas dengan keluhan benjolan di bekas laparotomi yang hilang timbul. Pada saat dioperasi isi kantong hernia adalah diverticulum meckel. Apakah diagnosis yang tepat?",
    options: ["Hernia spieghel", "Hernia littre", "Hernia bochdalek", "Hernia diafragmatika", "Hernia lumbalis"],
    answer: "Hernia littre"
  },
  {
    question: "Seorang pria umur 55 tahun masuk rumah sakit dengan muntah darah dan BAB hitam sejak 1 hari yang lalu. Dijumpai adanya spider naevi di dada, eritema palmaris dan ginekomastia. Apakah diagnosis pada pasien diatas?",
    options: ["Hepatitis akut", "Fatty liver", "Sirosis hepatis", "Kolelitiasis", "Hepatitis kronik"],
    answer: "Sirosis hepatis"
  },
  {
    question: "Seorang perempuan 17 tahun datang ke IGD RS dengan keluhan kram perut sejak 1 jam. Pasien sejak kecil tidak suka minum susu. Sebelumnya pasien minum susu sapi di kafe. Mual serta perut kembung dikeluhkan. Apakah kemungkinan diagnosa pada pasien ini?",
    options: ["Pankreatitis", "Sprue celiac", "Dyspepsia", "Penyakit Chron", "Intoleransi laktosa"],
    answer: "Intoleransi laktosa"
  },
  {
    question: "Seorang perempuan 50 tahun dibawa ke IGD RS dengan keluhan nyeri perut kanan atas sejak 4 jam yang lalu. Nyeri menjalar ke tulang belikat kanan dan ke punggung. Murphys sign positif. Leukosit 14.500/mm3. Apakah kemungkinan diagnosis pada pasien ini?",
    options: ["Angina pektoris", "Kolesistitis", "Gastritis", "GERD", "Ulkus peptikum"],
    answer: "Kolesistitis"
  },
  {
    question: "Seorang laki-laki berusia 20 tahun datang ke puskesmas dengan keluhan perut kembung, tidak bisa kentut dan tidak bisa buang air besar selama 2 hari. Tidak didapatkan defans muskuler. Pada auskultasi, terdapat metallic sound. Apakah diagnosisnya?",
    options: ["Peritonitis", "Periapendicular abses", "Appendisitis", "Ileus paralitik", "Ileus obstruktif"],
    answer: "Ileus obstruktif"
  },
  {
    question: "Seorang wanita, usia 37 tahun bekerja sebagai marketing dengan keluhan sakit bagian perut selama 8 bulan. Sudah dilakukan operasi usus buntu, endoskopi, dan kolonoskopi dengan hasil normal. Apakah diagnosis yang tepat untuk kasus diatas?",
    options: [
      "Inflammatory bowel disease",
      "Irritable bowel syndrome (IBS)",
      "Crohn's disease",
      "Ulcerative colitis",
      "Dyspepsia tipe fungsional"
    ],
    answer: "Irritable bowel syndrome (IBS)"
  },
  {
    question: "Seorang perempuan 47 tahun dibawa ke IGD RS dengan keluhan nyeri ulu hati sejak 3 hari yang lalu. Nyeri seperti ditusuk-tusuk dan hilang timbul. Perut kembung dan mual. Nyeri tekan epigastrium (+). Apakah diagnosis yang paling mungkin?",
    options: ["Gastritis", "Kolesistitis", "Apendisitis", "Hepatitis", "Kolelitiasis"],
    answer: "Gastritis"
  },
  {
    question: "Seorang anak laki-laki 2 tahun datang ke puskesmas dengan keluhan perut kembung dan berkurang bila BAB. Sebelumnya harus dirangsang dengan memasukkan sabun mandi ke dalam anus. RT: ampulla collaps. Apakah diagnosis yang tepat?",
    options: ["Hirschprung disease", "Atresia ani letak tinggi", "Crohn disease", "Invaginasi", "Diverticulitis"],
    answer: "Hirschprung disease"
  },
  {
    question: "Seorang bayi laki-laki berusia 3 minggu dibawa ibunya ke praktek dokter dengan keluhan testis membesar tiap kali bayinya menangis. Bayi mengalami demam 38,5°C. Pada perabaan testis terasa sakit. Tes transluminasi (+). Apakah diagnosis yang tepat?",
    options: ["Undescensus testis", "Hernia scrotalis", "Torsio testis", "Hidrokel", "Radang testis"],
    answer: "Hidrokel"
  },
  {
    question: "Seorang laki-laki berusia 30 tahun dengan keluhan perut kembung tidak bisa BAB sejak 2 hari. 2 tahun yang lalu pernah operasi usus buntu. TD 70/40, perfusi dingin dan pucat basah. Penanganan yang awal adalah:",
    options: [
      "Dilakukan pemeriksaan foto rontgen abdomen",
      "Pasang urin kateter",
      "Diberikan oksigenasi kateter hidung 4 L/m",
      "Dilakukan infus RL untuk rehidrasi",
      "Diberikan suntikan adrenalin 0,5 mg/i.m"
    ],
    answer: "Dilakukan infus RL untuk rehidrasi"
  },
  {
    question: "Seorang laki-laki berusia 55 tahun dibawa ke IGD RS dengan keluhan mata kuning serta badan terasa letih dan lesu. Pasien memiliki riwayat GGK dan sering mendapat transfusi darah. Saat ini menjalani hemodialisa rutin. HBsAg negatif, anti HCV positif. Apakah diagnosa pasien ini?",
    options: ["Kolelitiasis", "Ca caput pankreas", "Kolesistitis", "Hepatitis C", "Hepatitis B kronis"],
    answer: "Hepatitis C"
  },
  {
    question: "Seorang perempuan berusia 55 tahun mengeluh nyeri abdomen atas dengan tinja seperti ter. Pada pemeriksaan endoskopi saluran cerna bagian atas terdapat sub-mukosa yang padat, licin, kekuningan. Pada pemeriksaan jaringan operasi menunjukkan sel-sel gelondong dengan sitoplasma bervakuola. Apa kemungkinan diagnosis yang paling mungkin?",
    options: [
      "Adenokarsinoma lambung",
      "Tukak peptik",
      "Limfoma lambung",
      "Tumor stroma gastrointestinal",
      "Hiperplasia polip"
    ],
    answer: "Tumor stroma gastrointestinal"
  },
  {
    question: "Seorang bayi laki-laki berusia 5 minggu datang berobat ke klinik diantar oleh ibunya. Ibu sebelum kehamilan pernah dirawat inap karena infeksi virus. Apakah jenis virus yang menginfeksi anak tersebut?",
    options: ["HDV", "HAV", "HEV", "HCV", "HBV"],
    answer: "HBV"
  },
  {
    question: "Seorang laki-laki berusia 40 tahun datang ke puskesmas dengan keluhan nyeri di bagian anus dan perut bagian bawah, disertai dorongan untuk BAB terus menerus, keluar lendir atau darah dari anus. Riwayat sosial: pasien mempunyai pasangan sesama jenis. Apakah diagnosis yang paling mungkin?",
    options: ["Hemoroid interna", "Gastroenteritis", "Appendisitis", "Demam tifoid", "Proktitis"],
    answer: "Proktitis"
  },
  {
    question: "Analisa cairan pleura tersebut dibawah ini merupakan ciri eksudat:",
    options: ["Kadar LDH < 200 IU", "Jumlah sel < 500", "Protein < 3gr/dl", "Kadar glukosa sama dengan plasma", "Test Rivalta positif"],
    answer: "Test Rivalta positif"
  },
  {
    question: "Obat beta blocker yang biasanya digunakan untuk mengurangi tekanan portal dan perdarahan esofagus adalah:",
    options: ["Bisoprolol", "Sotalol", "Propranolol", "Atenolol", "Acebutolol"],
    answer: "Propranolol"
  },
  {
    question: "Seorang bayi dibawa ibunya ke UGD RS karena adanya benjolan pada bagian perut. Terdapat invaginasi yang bisa menghambat aliran dari arteri mesenterika superior. Apakah yang merupakan cabang dari arteri ini?",
    options: ["A. Ileocolica", "A. Sigmoidea", "A. Gastrica sinistra", "A. Linealis", "A. Colica sinistra"],
    answer: "A. Ileocolica"
  },
  {
    question: "Seorang laki-laki berusia 65 tahun mengeluh gangguan pencernaan setelah makan dan heart burn datang dengan nyeri abdomen atas. Sudah mendapat terapi PPI selama 6 bulan tapi keluhan tidak berkurang. Pada pemeriksaan endoskopi dijumpai benjolan pada bagian distal esofagus. Pada pemeriksaan histopatologi tampak sel-sel atipik membentuk kelenjar dengan 'mucin pool' yang masif. Diagnosa pasien:",
    options: [
      "Lymphoma",
      "Mucinous adenocarcinoma arising in Barrett esophagus",
      "Adenoma",
      "Squamous cell carcinoma",
      "Gastritis"
    ],
    answer: "Mucinous adenocarcinoma arising in Barrett esophagus"
  },
  {
    question: "Seorang laki-laki berusia 25 tahun datang dengan keluhan BAB berdarah merah segar sejak 3 hari. Didiagnosis dengan Crohn's disease. Jenis lemak yang dianjurkan adalah:",
    options: ["Kolesterol", "Short chain fatty acid", "Medium chain triglyceride", "Lemak trans", "Long chain triglyceride"],
    answer: "Medium chain triglyceride"
  },
  {
    question: "Perbedaan organik antara inflammatory bowel disease (IBD) dan irritable bowel syndrome (IBS):",
    options: [
      "Adanya lesi pada dinding saluran cerna",
      "Adanya gangguan infeksi",
      "Adanya pemberian antibiotika yang berlebihan",
      "Komplikasi kanker pada saluran cerna",
      "Adanya gangguan psikosomatis"
    ],
    answer: "Adanya lesi pada dinding saluran cerna"
  },
  {
    question: "Pengrusakan pada daerah lateral hipotalamus sangat berpengaruh pada keadaan dibawah ini antara lain:",
    options: ["Gangguan nafsu makan", "Kelemahan otot", "Kesulitan berkonsentrasi", "Kesulitan bernapas", "Gangguan tidur"],
    answer: "Gangguan nafsu makan"
  },
  {
    question: "Otot pada dinding abdomen bagian anterior yang letaknya paling dalam adalah:",
    options: [
      "M. Transversus abdominis",
      "M. Pyramidalis",
      "M. Rectus abdominis",
      "M. Obliquus abdominis internus",
      "M. Obliquus abdominis externus"
    ],
    answer: "M. Transversus abdominis"
  },
  {
    question: "Seorang perempuan 35 tahun datang ke poliklinik umum RS dengan keluhan nyeri ulu hati, rasa terbakar, sulit menelan, mual dan muntah. Pasien sudah mendapat ranitidine tapi tidak mengalami perbaikan. Apakah diagnosis yang paling tepat?",
    options: ["GERD", "Kolesistitis", "Dyspepsia", "Gastritis", "Kolelitiasis"],
    answer: "GERD"
  },
  {
    question: "Seorang anak laki-laki berusia 10 tahun dibawa ke puskesmas dengan keluhan gatal-gatal dan kemerahan yang memanjang di punggung kaki kanannya. Pasien suka main-main bola di dekat tempat pembuangan sampah dan malas memakai alas kaki. Eosinophil meningkat. Apakah diagnosis yang tepat?",
    options: ["Trichuriasis", "Ascariasis", "Taeniasis", "Lung migration", "Cutaneous larva migrans"],
    answer: "Cutaneous larva migrans"
  },
  {
    question: "Seorang perempuan berusia 50 tahun dirujuk ke poliklinik RS dengan keluhan jaundice berat. Didiagnosa dengan kanker pankreas. Lokasi kanker pankreas tersebut yang paling mungkin berada pada bagian:",
    options: ["Processus uncinatus", "Corpus", "Cauda", "Duktus pancreatis santorini", "Caput"],
    answer: "Caput"
  },
  {
    question: "Pertanda serologi virus hepatitis berikut yang menyatakan kekebalan atau imunitas terhadap infeksi virus hepatitis B adalah:",
    options: ["Anti HBc IgM", "HBeAg", "HBV-DNA", "Anti HBe", "Anti HBs"],
    answer: "Anti HBs"
  },
  {
    question: "Seorang laki-laki berusia 56 tahun datang dengan keluhan perut membesar, gembung dan tidak ada nafsu makan, yang telah berlangsung 2 minggu. Sudah dapat pengobatan antasida dan ranitidine tapi keluhan tidak berkurang. Hasil pemeriksaan USG menunjukkan liver cirrhosis dan ascites. Apakah pengobatan terhadap komplikasi perdarahan dapat diberikan?",
    options: ["Furosemide", "Somatostatin dan beta bloker", "Spironolakton", "Beta bloker", "Somatostatin"],
    answer: "Somatostatin dan beta bloker"
  },
  {
    question: "Seorang perempuan berusia 50 tahun datang ke praktek anda dengan keluhan nyeri ulu hati berlangsung 2 minggu, terutama malam hari. Pasien dyspepsia ini dapat diterapi dengan menggunakan obat inhibitor H+, K+, ATPase yaitu:",
    options: ["Lansoprazole", "Famotidine", "Metoclopramide", "Domperidone"],
    answer: "Lansoprazole"
  },
  {
    question: "Area otak yang memainkan peran penting dalam produksi hormon dan membantu merangsang banyak proses penting dalam tubuh serta homeostasis, antara lain:",
    options: ["Hipotalamus", "Hipopise posterior", "Medulla oblongata", "Cerebellum", "Hipopise anterior"],
    answer: "Hipotalamus"
  },
  {
    question: "Seorang laki-laki berusia 40 tahun datang ke dokter dengan keluhan bercak putih di bagian bawah lidah sejak 1 minggu. Bercak tidak terasa nyeri. Riwayat merokok selama 20 tahun. Plak putih tidak bisa diangkat. Apakah diagnosis yang tepat?",
    options: ["Ulkus apthosa", "Leukoplakia", "Karsinoma sel skuamosa", "Stomatitis jamur", "Oral trush"],
    answer: "Leukoplakia"
  },
  {
    question: "Seorang bayi laki-laki berusia 6 bulan dibawa oleh ibunya ke IGD dengan keluhan sering tiba-tiba menangis karena sakit perut berulang disertai muntah dan BAB berlendir berwarna kemerahan. Pada pemeriksaan USG abdomen didapatkan massa dengan gambaran 'doughnut sign atau target sign'. Diagnosa yang tepat untuk pasien ini adalah:",
    options: ["Ileus obstruksi", "Tumor intra abdomen", "Invaginasi", "Volvulus", "Peritonitis"],
    answer: "Invaginasi"
  },
  {
    question: "Seorang laki-laki berusia 46 tahun datang ke praktek dokter dengan keluhan nyeri pada perut bagian kanan atas sejak 3 bulan. Ibu pasien meninggal dunia pada umur 56 tahun karena muntah darah dan perut yang membuncit. Hepar teraba 3 jari dibawah arcus costa, keras berbenjol, nyeri tekan (+), bruit (+). Apakah diagnosis yang tepat?",
    options: ["Hepatoma", "Limfoma", "Hepatitis kronis", "Fatty liver", "Abses hepar"],
    answer: "Hepatoma"
  },
  {
    question: "Seorang wanita berusia 22 tahun datang berobat dengan keluhan mencret 7 kali. Mencret dengan konsistensi air muncrat dan perut kembung. Dicurigai diare yang disebabkan oleh infeksi bakteri. Apakah bakteri yang menginfeksi pasien tersebut?",
    options: ["Salmonella", "Herpes virus", "Shigella dysentriae", "Clostridium tetani", "Escherichia coli"],
    answer: "Escherichia coli"
  },
  {
    question: "Pemeriksaan enzim untuk mendiagnosa pankreatitis yang lebih spesifik adalah:",
    options: ["Lipase", "SGPT", "Amilase", "CA 19-9", "SGOT"],
    answer: "Lipase"
  },
  {
    question: "Pemeriksaan mikroskopis menghitung jumlah sel leukosit dilakukan dengan memakai larutan:",
    options: ["Rees Ecker", "Turk", "Giemsa", "Na Citrate 3,8%", "Hayem"],
    answer: "Turk"
  },
  {
    question: "Seorang bayi laki-laki berusia 8 bulan diantar oleh kedua orang tuanya ke IGD RS dengan keluhan muntah hingga 20 kali sehari, BAB berdarah berwarna hitam bercampur lendir. Pada pemeriksaan radiologi abdomen dijumpai coil spring dan tampak air fluid level. Apa diagnosa yang paling mungkin?",
    options: ["Enterocolitis nekrotikans", "Hirschprung disease", "Invaginasi", "Ileus paralitik", "Gastroenteritis"],
    answer: "Invaginasi"
  },
  {
    question: "Gambaran ulkus peptikum pada foto esofagus-maag-duodenum:",
    options: ["Additional shadow", "Filling defect", "Deformity", "Rigidity", "Air fluid level"],
    answer: "Deformity"
  },
  {
    question: "Seorang bayi laki-laki berusia 5 hari dibawa ibunya datang ke praktek dokter dengan keluhan kulit menguning mulai dari wajah hingga dada. Hal ini dialami sejak 2 hari yang lalu, ibu malas menyusui karena putting susu lecet. Saat ini kondisi bayi masih aktif dan kuat menghisap. Diagnosis yang paling memungkinkan adalah:",
    options: ["Breast milk jaundice", "Breast feeding jaundice", "Dubin Johnson syndrome", "Ikterus fisiologis", "Atresia bilier"],
    answer: "Breast feeding jaundice"
  },
  {
    question: "Seorang anak laki-laki berusia 10 tahun dibawa ke puskesmas dengan keluhan gatal-gatal dan kemerahan yang memanjang di punggung kaki kanannya. Malas memakai alas kaki. Eosinophil meningkat. Bagaimana patofisiologi gatal-gatal kemerahan kasus di atas?",
    options: [
      "Tertelan telur infeksi yang mengandung tinja penderita",
      "Melalui kaki lipas atau lalat yang mengotori makanan manusia",
      "Larva filariform di tanah yang masuk melalui kulit kaki",
      "Termakan ikan yang mengandung serkaria",
      "Memakan daging sapi yang mengandung proglotid cacing"
    ],
    answer: "Larva filariform di tanah yang masuk melalui kulit kaki"
  },
  {
    question: "Seorang bayi laki-laki berusia 18 bulan datang berobat ke klinik dengan keluhan mencret. Feses encer, dialami 5 kali sejak pagi tadi. Minggu lalu juga mengalami keluhan yang sama namun sembuh sendiri. Tidak ada demam dan dehidrasi. Apakah etiologi dari keluhan pasien?",
    options: [
      "Escherichia coli enterotoksigenik",
      "Escherichia coli enterohaemoragik",
      "Escherichia coli enteropatogenik",
      "Escherichia coli enteroinvasif",
      "Escherichia coli intestinal"
    ],
    answer: "Escherichia coli enteropatogenik"
  },
  {
    question: "Larutan yang dipakai untuk pemeriksaan feses adalah:",
    options: ["Metilen blue", "Gentian violet", "Eosin 2%", "KOH 10%", "Brilliant cresil blue (BCB)"],
    answer: "Eosin 2%"
  },
  {
    question: "Seorang laki-laki berusia 30 tahun datang ke poli RS dengan keluhan nyeri saat BAB sejak 1 minggu terakhir. Nyeri dirasakan seperti tersayat benda tajam dan bertahan hingga 30 menit. Disertai darah segar. Kotoran saat BAB sering keras. Apa diagnosa yang paling mungkin?",
    options: ["Ulkus rektal", "Fisura anus", "Fistula anal", "Ulkus perianal", "Hemoroid grade 3-4"],
    answer: "Fisura anus"
  },
  {
    question: "Seorang anak laki-laki berusia 4 bulan, datang ke IGD RS dengan diare cair selama 2 hari, tinja berbau asam. Gejala timbul sejak anak dikenalkan dengan susu formula. Dari kasus di atas pemeriksaan penunjang yang paling tepat untuk menegakkan diagnosis tersebut adalah:",
    options: ["Kultur feses", "Uji hidrogen nafas (Breath hydrogen test)", "Foto polos abdomen", "Darah lengkap", "Urinalisis"],
    answer: "Uji hidrogen nafas (Breath hydrogen test)"
  },
  {
    question: "Seorang perempuan berusia 45 tahun datang ke UGD RS dengan keluhan sakit dan ada benjolan pada daerah lipat paha. Pada pemeriksaan dijumpai adanya benjolan pada canalis inguinalis. Apakah isi benjolan yang mungkin pada daerah tersebut?",
    options: [
      "Ligamentum laterale",
      "Ligamentum teres uteri",
      "Ligamentum ovary propii",
      "Ligamentum latum",
      "Ligamentum suspensorium"
    ],
    answer: "Ligamentum teres uteri"
  },
  {
    question: "Seorang laki-laki berusia 45 tahun datang ke poli RS dengan keluhan benjolan di anus. Benjolan keluar terlebih dahulu sebelum kotoran keluar saat BAB. Disertai darah segar yang menetes. Benjolan dapat masuk secara spontan. Apa diagnosis yang paling mungkin dialami pasien?",
    options: ["Abses peri anal", "Prolaps rekti", "Hemoroid grade 1-2", "Fistula peri anal", "Hemoroid grade 3-4"],
    answer: "Hemoroid grade 1-2"
  },
  {
    question: "Organ-organ pada abdomen di bawah ini yang letaknya tidak berada pada kantong intraperitoneal adalah:",
    options: ["Hepar", "Ginjal", "Gaster", "Sebagian kolon", "Lien"],
    answer: "Ginjal"
  },
  {
    question: "Penyakit Hirschprung pada gambaran radiologi:",
    options: ["Ada coil spring", "Ada multiple air fluid level", "Bagian proksimal dilatasi", "Ada tanda-tanda pneumoperitoneum", "Ada herring bone"],
    answer: "Bagian proksimal dilatasi"
  },
  {
    question: "Seorang anak perempuan berusia 3 tahun datang dengan keluhan muntah tiap kali diberi makan atau minum, keluhan ini dialami sejak 6 bulan yang lalu, anak mengalami penurunan berat badan. Pemeriksaan penunjang untuk menegakkan diagnosis penyakit tersebut adalah:",
    options: ["Foto polos abdomen", "pH probe (12-24 jam)", "USG abdomen", "CT scan abdomen", "Endoskopi"],
    answer: "pH probe (12-24 jam)"
  },
  {
    question: "Seorang perempuan berusia 37 tahun datang ke puskesmas dengan keluhan nyeri menelan walaupun hanya minum air putih. Pada pemeriksaan barium didapatkan gambaran 'paruh burung'. Apa diagnosis yang tepat?",
    options: ["Gastritis erosiva", "Esofagitis erosif", "Akalasia", "Esofagia", "Esofagitis ulseratif"],
    answer: "Akalasia"
  },
  {
    question: "Diagnostik Gall Bladder Stone efektif 90-95%:",
    options: ["CT scan", "Cholangiogram", "Ultrasonografi", "Fungsi hati dan serum amilase", "X-Ray"],
    answer: "Ultrasonografi"
  },
  {
    question: "Gambaran varises esofagus pada esofagogram:",
    options: ["Kerancuan mukosa", "Herring bone", "Filling defect", "Cobble stone", "Air fluid level"],
    answer: "Filling defect"
  },
  {
    question: "Seorang laki-laki berusia 38 tahun datang ke UGD RS dengan keluhan rasa tidak enak di bagian perut. Pemeriksaan foto rontgen abdomen tampak banyak udara pada lambung. Bagian dari organ lambung manakah yang dimaksud?",
    options: ["Fundus", "Kurvatura major", "Gastro-oesophageal junction", "Kurvatura minor", "Cardia"],
    answer: "Fundus"
  },
  {
    question: "Untuk melindungi tubuh dari berbagai mikroorganisme dan bakteri patogen yang masuk melalui mulut, lambung menghasilkan:",
    options: ["B12", "Intrinsic factor", "HCl", "Enzim pepsinogen", "Lipase"],
    answer: "HCl"
  },
  {
    question: "Seorang anak perempuan usia 3 tahun dirujuk dari RSUD ke RS kota dengan keluhan muntah darah, seluruh tubuh menguning, dan perut membesar. HBsAg (+), USG hepar menunjukkan fibrosis, mengecil, permukaan tidak rata (nodul), asites, dan pelebaran vena hepatika. Diagnosis yang paling memungkinkan untuk kasus ini adalah:",
    options: ["Hepatitis B", "Batu empedu", "Atresia bilier", "Ikterus fisiologis", "Sirosis hepatis"],
    answer: "Sirosis hepatis"
  },
  {
    question: "Struktur manakah yang terletak di tempat kerongkongan menembus diafragma?",
    options: ["Lower esophageal sphincter", "Upper esophageal sphincter", "Esophageal hiatus", "Tidak ada jawaban yang benar", "Cardiac orifice"],
    answer: "Esophageal hiatus"
  },
  {
    question: "Seorang bayi laki-laki berusia 2 minggu datang ke IGD RS dengan keluhan muntah berwarna hijau, selama 2 hari belum buang air besar. Pada pemeriksaan colok dubur didapatkan pergerakan meconium melambat dan obstipasi berulang. Apakah diagnosis yang tepat?",
    options: ["Anal membrane stenosis", "Meconium ileus", "Rectal stenosis", "Meconium plug syndrome", "Penyakit Hirschprung"],
    answer: "Penyakit Hirschprung"
  },
  {
    question: "Seorang bayi perempuan berusia 3 bulan datang ke IGD RS dengan keluhan seluruh badan timbul ruam kemerahan, mata berair dan merah setelah diberi susu formula standar. Diagnosa yang paling memungkinkan adalah:",
    options: ["Cacar air/varisela", "Alergi susu sapi", "Demam berdarah dengue", "Morbili", "Intoleransi laktosa"],
    answer: "Alergi susu sapi"
  },
  {
    question: "Glukokortikosteroid dapat digunakan untuk mengatasi peradangan pada IBD. Untuk mengatasi efek sampingnya dapat diganti dengan obat:",
    options: ["Monoclonal antibody", "Metotrexate", "Sulfasalazin", "Azathiopirin", "Anti TNF alpha"],
    answer: "Azathiopirin"
  },
  {
    question: "Pemeriksaan yeyunum dan ileum dengan:",
    options: ["Polos abdomen", "Barium enema", "Barium swallow", "USG", "Barium follow through"],
    answer: "Barium follow through"
  },
  {
    question: "Seorang laki-laki berusia 64 tahun datang ke puskesmas dengan keluhan benjolan di lipatan paha. Benjolan turun saat mengedan dan masuk saat istirahat. Apakah diagnosis yang tepat?",
    options: ["Hernia inguinalis", "Hernia skrotalis", "Hernia irreponibilis", "Hernia strangulata", "Hernia reponibilis"],
    answer: "Hernia reponibilis"
  },
  {
    question: "Seorang perempuan 55 tahun datang ke puskesmas dengan keluhan rasa panas di dada, hilang timbul, selama 4 minggu. Sudah minum cimetidine dan antasida, belum berkurang. Hasil pemeriksaan endoskopi menunjukkan esofagitis. Obat rasional yang diresepkan:",
    options: ["Bismuth", "Rabeprazole", "Ranitidine + Metopramide", "Rabeprazole + Domperidone", "Ranitidine"],
    answer: "Rabeprazole + Domperidone"
  },
  {
    question: "Seorang perempuan, 50 tahun datang ke poliklinik umum RS dengan keluhan benjolan di pusar, sejak melahirkan anak ke-5, 10 tahun yang lalu. Benjolan tidak dapat masuk kembali dan terasa nyeri. Finger test (-). Apakah diagnosis yang tepat?",
    options: ["Hernia inkarserata", "Hernia omentum", "Hernia umbilikalis", "Hernia femoralis", "Hernia inguinalis"],
    answer: "Hernia inkarserata"
  },
  {
    question: "Seorang pria berusia 19 tahun datang ke praktek saudara dengan keluhan mual-mual. Sklera menguning, hati membesar, nyeri tekan abdomen, limfa membesar disertai adenopati pada leher. Apakah jenis virus yang paling memungkinkan menginfeksi pasien tersebut?",
    options: ["HCV", "HBV", "HAV", "HDV", "HEV"],
    answer: "HAV"
  },
  {
    question: "Seorang laki-laki berusia 45 tahun mengeluh nyeri abdomen dan buang air besar diare. Pada pemeriksaan histopatologi dijumpai gambaran polipoid dengan pelapis epitel kuboid, inti bulat, kromatin halus, kelenjar bentuk bulat tubular. Apa kemungkinan diagnosis yang paling mungkin?",
    options: ["Hyperplasia polyp", "Adenomatous polyp", "Adenocarcinoma", "Gastritis"],
    answer: "Adenomatous polyp"
  },
  {
    question: "Seorang bayi laki-laki berusia 1 bulan datang dibawa ibunya ke puskesmas dengan keluhan selalu muntah setiap kali menyusu. Bayi selalu terlihat lapar dan ingin menyusu kembali. Pada perabaan abdomen teraba kenyal berbentuk olive di bawah epigastrium. Apa kemungkinan diagnosis?",
    options: ["Stenosis pilori", "Volvulus", "Tumor intrabdomen", "Ileus", "Intususepsi"],
    answer: "Stenosis pilori"
  },
  {
    question: "Seorang pria berusia 21 tahun dicurigai pasien terinfeksi virus pada heparnya. Virus hepatitis yang menginfeksi ini sangat pandai merubah dirinya dengan cepat sehingga tubuh tidak dapat melawan virus dengan efektif. Apakah nama virus yang menginfeksi pasien tersebut?",
    options: ["HAV", "HCV", "HBV", "HEV", "HDV"],
    answer: "HCV"
  },
  {
    question: "Seorang bayi laki-laki baru lahir dengan berat badan 3000 gram usia 5 jam, seluruh badan menguning, bayi malas mengisap. Kadar bilirubin 20 mg/dL. Dari data tersebut maka bayi tersebut mengalami:",
    options: ["Patologis jaundice", "Fisiologis jaundice", "BBLR", "Asfiksia neonatorum", "Hipoglikemia"],
    answer: "Patologis jaundice"
  },
  {
    question: "Komplikasi utama pankreatitis:",
    options: ["Atelectasis, pneumonia", "Hipotensi, hipovolemik", "GI bleeding", "Hipoglikemia", "DIC"],
    answer: "Hipotensi, hipovolemik"
  },
  {
    question: "Seorang anak laki-laki berusia 2 bulan dibawa ke puskesmas dengan keluhan sumbing bibir dan langit (labiognatopalatoschizis unilateral sinistra komplit). Kapan usia pasien tersebut yang paling tepat dilakukan labioplasty?",
    options: ["10 bulan", "10 hari", "10 tahun", "10 jam", "10 minggu"],
    answer: "10 bulan"
  },
  {
    question: "Seorang laki-laki berusia 34 tahun berobat ke dokter gigi dengan keluhan adanya benjolan pada gusi rahang atas kiri sejak 2 bulan. Pada pemeriksaan oral cavity dijumpai benjolan sebesar biji jagung yang mudah berdarah namun tidak terdapat rasa nyeri pada gingival. Diagnosa pasien adalah:",
    options: ["Squamous cell carcinoma", "Gingivitis", "Adenoma", "Epulis granulomatosa", "Oral trush"],
    answer: "Epulis granulomatosa"
  },
  {
    question: "Pada proses aktif absorbsi, dengan menggunakan energi dalam bentuk ATP. Nutrisi yang menggunakan mekanisme ini adalah:",
    options: ["Air", "Vitamin", "Mineral", "Lemak", "Glukosa"],
    answer: "Glukosa"
  },
  {
    question: "Seorang laki-laki berusia 24 tahun dibawa ke IGD dengan penurunan kesadaran. Sebelumnya kejang 4 jam yang lalu. Pasien pengguna obat-obatan terlarang. Pada pemeriksaan ekstremitas didapatkan kelumpuhan pada ekstremitas inferior. Apakah kemungkinan diagnosis pada pasien ini?",
    options: ["Cedera tulang belakang", "Cedera otak", "HIV", "Toxoplasmosis", "Botulisme"],
    answer: "Toxoplasmosis"
  },
  {
    question: "Kelenjar saliva memproduksi air liur dalam satu hari sebanyak:",
    options: ["1,5 liter", "5 liter", "3 liter", "10 liter", "4 liter"],
    answer: "1,5 liter"
  },
  {
    question: "Seorang perempuan berusia 30 tahun datang ke praktek dokter dengan rasa tidak enak pada perut bagian kiri. Pada pemeriksaan dijumpai pembesaran dari organ lien. Dimanakah proyeksi normal organ ini secara topografi anatomi?",
    options: [
      "Pada posterior costae 10-12",
      "Pada latero-posterior region iliaca sinistra",
      "Pada medial costae 6-12",
      "Pada latero-posterior costae 9-10 sinistra",
      "Pada anterior abdomen regio epigastrium"
    ],
    answer: "Pada latero-posterior costae 9-10 sinistra"
  },
  {
    question: "Seorang laki-laki berusia 45 tahun datang ke IGD RS dengan keluhan nyeri di perut. Awal nyeri hanya di kanan saja, tetapi kemudian menyebar ke seluruh perut. Tekanan darah mulai turun, suhu 39°. Defans muskuler (+). Apakah diagnosis yang tepat?",
    options: ["Appendisitis kronis", "Peritonitis", "Appendisitis akut", "Ileus obstruktif", "Pankreatitis"],
    answer: "Peritonitis"
  },
  {
    question: "Seorang pria berusia 19 tahun datang ke praktek saudara dengan keluhan mencret. Mencret dengan konsistensi lembek sebanyak 3 kali. Feses terlihat berlendir dan berdarah. Dari pemeriksaan fisik dicurigai pasien menderita infeksi bakteri. Apakah bakteri yang menginfeksi pasien tersebut?",
    options: ["Salmonella", "Shigella dysentriae", "Escherichia coli", "Candida albicans", "Mycobacterium tuberculosis"],
    answer: "Shigella dysentriae"
  },
  {
    question: "Seorang laki-laki berusia 20 tahun datang ke puskesmas dengan keluhan bengkak dan nyeri selangkangan kanan sejak 2 minggu. Keluhan disertai edema dan eritema, mual dan muntah:",
    options: ["Hidrokel", "Granul inguinal", "Hernia skrotalis", "Lifogranuloma veneralis", "Hernia inguinal"],
    answer: "Hernia inguinal"
  },
  {
    question: "Seorang laki-laki usia 14 tahun datang ke poliklinik RS dengan keluhan mata kuning sejak 3 hari yang lalu. SGPT meningkat 3 kali lipat dari nilai normal, anti HAV IgM reaktif. Sebelumnya 1 minggu yang lalu teman sebangku juga dirawat di RS dengan keluhan yang sama. Diagnosis yang paling memungkinkan adalah:",
    options: ["Hepatitis A virus", "Hepatitis C virus", "Hepatitis B virus", "Hepatitis D virus", "Hepatitis E virus"],
    answer: "Hepatitis A virus"
  },
  {
    question: "Seorang laki-laki berusia 12 tahun dibawa ibunya ke UGD RS dengan keluhan sakit dan bengkak pada pipi bagian bawah kiri disertai demam sejak 3 hari yang lalu. Pasien didiagnosa dengan peradangan pada kelenjar liur pada daerah pipi bagian bawah. Kelenjar liur manakah yang dimaksud?",
    options: ["Submandibular gland", "Parotid gland", "Minor salivary gland", "Lacrimalis gland", "Sublingual gland"],
    answer: "Parotid gland"
  },
  {
    question: "Klinis karakteristik Toxin Botulinum:",
    options: [
      "Dilatasi pupil yang reversibel, mukosa kering, kelumpuhan otot progresif, mortalitas tinggi",
      "Miosis pupil yang menetap, mukosa kering, kelumpuhan otot progresif, mortalitas tinggi",
      "Dilatasi pupil yang menetap, hipersalivasi, kelumpuhan otot progresif, mortalitas tinggi",
      "Dilatasi pupil yang menetap, mukosa kering, kelumpuhan otot progresif, mortalitas tinggi",
      "Dilatasi pupil yang menetap, mukosa kering, kelumpuhan otot progresif, mortalitas rendah"
    ],
    answer: "Dilatasi pupil yang menetap, mukosa kering, kelumpuhan otot progresif, mortalitas tinggi"
  },
  {
    question: "Seorang anak perempuan berusia 3 tahun datang ke puskesmas dengan keluhan muntah tiap kali diberi makan atau minum sejak 6 bulan yang lalu. Anak mengalami penurunan berat badan. Dari gejala diatas diagnosis yang paling mendekati adalah:",
    options: ["Dyspepsia", "Keracunan makanan", "Trauma kapitis", "GERD", "Gastroenteritis"],
    answer: "GERD"
  },
  {
    question: "Seorang anak perempuan berusia 3 tahun dirujuk dari RSUD ke RS kota dengan keluhan muntah darah, seluruh tubuh menguning, dan perut membesar. HBsAg (+), USG hepar mengalami fibrosis dan mengecil, permukaan tidak rata (nodul), asites, dan pelebaran vena hepatika. Pencegahan yang dapat dilakukan agar kasus serupa tidak terjadi pada anak adalah dengan memberikan:",
    options: ["Imunisasi MMR", "Imunisasi DPT", "Imunisasi BCG", "Imunisasi Hepatitis B", "Imunisasi Polio"],
    answer: "Imunisasi Hepatitis B"
  },
  {
    question: "Stenosis pilorus hipertrofi:",
    options: ["Deformity", "Polip di pilorus", "Murphy sign", "Rigidity", "Doughnut sign"],
    answer: "Doughnut sign"
  },
  {
    question: "Enzim Gastric Lipase yang dihasilkan lambung memerlukan substrat:",
    options: ["Vitamin", "Protein", "Mineral", "Lemak", "Karbohidrat"],
    answer: "Lemak"
  },
  {
    question: "Seorang anak laki-laki berusia 10 tahun dibawa ke Puskesmas dengan keluhan gatal-gatal dan kemerahan yang memanjang di punggung kaki kanannya. Malas memakai alas kaki. Eosinophil meningkat. Terinfeksi apakah kira-kira anak ini?",
    options: ["Taenia saginata", "Ancylostoma duodenale", "Ascaris lumbricoides", "Trichuris trichiura", "Wucheria bancrofti"],
    answer: "Ancylostoma duodenale"
  },
  {
    question: "Seorang bayi laki-laki berusia 2 minggu datang ke IGD RS dengan keluhan muntah berwarna hijau, selama 2 hari belum buang air besar. Pada pemeriksaan colok dubur didapatkan pergerakan meconium melambat dan obstipasi berulang. Apakah diagnosis yang tepat?",
    options: ["Anal membrane stenosis", "Meconium ileus", "Rectal stenosis", "Meconium plug syndrome", "Penyakit Hirschprung"],
    answer: "Penyakit Hirschprung"
  },
  {
    question: "Seorang laki-laki usia 46 tahun pekerjaan wiraswasta datang ke puskesmas dengan keluhan nyeri ulu hati disertai rasa gembung. Keluhan sering kambuh-kambuhan dan bila sering makan keluhannya berkurang. Apakah diagnosis yang tepat untuk kasus diatas?",
    options: ["Dispepsia unspesifik", "Dispepsia tipe ulcer", "Dispepsia fungsional", "Dispepsia tipe dismotilitas", "Irritable bowel syndrome"],
    answer: "Dispepsia tipe ulcer"
  },
  {
    question: "Seorang perempuan berusia 55 tahun mengeluh nyeri abdomen. Pada pemeriksaan histopatologi dijumpai gambaran kelenjar-kelenjar dengan bentuk yang panjang-panjang dan sebagian ada gambaran bunga kol, sel-sel sudah mengalami displasia. Apa kemungkinan diagnosis yang paling mungkin?",
    options: ["Adenomatous polyp", "Gastritis", "Limfoma", "Villous adenoma", "Hiperplasia polip"],
    answer: "Villous adenoma"
  },

  // ==================== SOAL LENGKAP UB GEH ====================
  {
    question: "Seorang bayi laki-laki baru lahir dengan berat badan 3000 gram usia 5 jam, seluruh badan menguning, bayi malas menghisap, kadar bilirubin 20 mg/dL. Dari data tersebut maka bayi tersebut mengalami:",
    options: ["BBLR (berat badan lahir rendah)", "Asfiksia neonatrum", "Fisiologis jaundice", "Patologis jaundice"],
    answer: "Patologis jaundice"
  },
  {
    question: "Seorang laki-laki usia 46 tahun pekerjaan wiraswasta datang ke puskesmas dengan keluhan nyeri ulu hati disertai rasa gembung. Keluhan sering kambuh-kambuhan dan bila sering makan keluhannya berkurang. Apakah diagnosis yang tepat untuk kasus diatas?",
    options: ["Irritable bowel syndrome", "Dispepsia tipe ulcer", "Dispepsia unspesifik", "Dispepsia tipe dismotilitas", "Dispepsia fungsional"],
    answer: "Dispepsia tipe ulcer"
  },
  {
    question: "Seorang laki-laki usia 55 tahun dibawa keluarganya ke IGD RS dengan keluhan mata kuning serta badan terasa letih dan lesu. Pasien memiliki riwayat GGK dan sering mendapatkan transfusi darah. Menjalani hemodialisa rutin 2 kali seminggu. HBsAg negatif, anti HCV positif. Apakah diagnosis pasien ini?",
    options: ["Hepatitis C", "Hepatitis B kronis", "Ca caput pankreas", "Kolesistitis", "Kolelitiasis"],
    answer: "Hepatitis C"
  },
  {
    question: "Seorang perempuan 50 tahun datang ke praktek anda dengan keluhan nyeri ulu hati sudah berlangsung 2 minggu, terutama malam hari. Pasien dapat diterapi dengan menggunakan obat inhibitor H+, K+, ATPase yaitu:",
    options: ["Femotidine", "Lansoprazole", "Metoclopramide", "Domperidone"],
    answer: "Lansoprazole"
  },
  {
    question: "Seorang laki-laki berusia 64 tahun datang ke puskesmas dengan keluhan benjolan di lipatan paha. Benjolan turun saat mengedan dan masuk saat istirahat. Apakah diagnosis yang tepat?",
    options: ["Hernia skrotalis", "Hernia reponibilis", "Hernia irreponibilis", "Hernia inguinalis", "Hernia strangulata"],
    answer: "Hernia reponibilis"
  },
  {
    question: "Area otak yang memainkan peran penting dalam produksi hormon dan membantu merangsang banyak proses penting dalam tubuh serta homeostasis, antara lain:",
    options: ["Hipopise posterior", "Hipotalamus", "Cerebellum", "Hipopise anterior", "Medulla oblongata"],
    answer: "Hipotalamus"
  },
  {
    question: "Seorang perempuan berusia 35 tahun datang dengan keluhan muntah dan nyeri ulu hati selama 5 hari. Tidak tersedia obat proton pump inhibitor. Apakah pengobatan yang diberikan dapat berupa:",
    options: ["Ranitidine", "Antasida + ranitidine", "Domperidone", "Domperidone + ranitidine", "Antasida tablet"],
    answer: "Domperidone + ranitidine"
  },
  {
    question: "Seorang perempuan umur 39 tahun datang dengan keluhan BAB hitam seperti aspal sejak 3 hari yang lalu. Disertai nyeri ulu hati yang memberat setelah makan. Pasien mempunyai riwayat mengkonsumsi tablet diklofenak natrium. Apakah diagnosis pada kasus diatas?",
    options: ["Tukak duodenum", "Varises esofagus", "Gastritis", "Pankreatitis", "Tukak gaster"],
    answer: "Tukak gaster"
  },
  {
    question: "Seorang bayi laki-laki berusia 5 hari dibawa ibunya datang ke praktek dokter dengan keluhan kulit menguning mulai dari wajah hingga dada. Ibu malas menyusui karena puting susu lecet. Saat ini kondisi bayi masih aktif dan kuat menghisap. Diagnosis yang paling memungkinkan untuk kasus diatas adalah:",
    options: ["Dubin Johnson syndrome", "Breast feeding jaundice", "Atresia bilier", "Breast milk jaundice"],
    answer: "Breast feeding jaundice"
  },
  {
    question: "Seorang perempuan 69 tahun datang ke IGD RS dengan keluhan benjolan pada perut kanan bawah yang hilang timbul sejak 15 tahun. Benjolan tidak bisa dimasukkan kembali ke dalam cavum abdominalis. Finger tip test dilakukan dan teraba di medial jari. Apakah diagnosis yang tepat untuk pasien diatas?",
    options: ["Lipoma", "Tumor abdomen", "Hernia inguinalis", "Abses inguinal", "Apendisitis"],
    answer: "Hernia inguinalis"
  },
  {
    question: "Seorang pria berusia 19 tahun datang ke praktek dengan keluhan mual-mual. Sklera menguning, hati membesar, nyeri tekan abdomen, limfa membesar disertai adenopati pada leher. Apakah jenis virus yang paling memungkinkan menginfeksi pasien tersebut?",
    options: ["HDV", "HCV", "HBV", "HEV", "HAV"],
    answer: "HAV"
  },
  {
    question: "Gambaran ulkus peptikum:",
    options: ["Rigidity", "Air fluid level", "Deformity", "Filling defect", "Additional shadow"],
    answer: "Deformity"
  },
  {
    question: "Seorang anak usia 3 tahun dirujuk ke RS kota dengan keluhan muntah darah, seluruh tubuh menguning dan perut membesar. HBsAg (+), USG hepar mengalami fibrosis dan mengecil. Pencegahan yang dapat dilakukan agar kasus serupa tidak terjadi pada anak adalah dengan memberikan:",
    options: ["Imunisasi MMR", "Imunisasi Hepatitis B", "Imunisasi BCG", "Imunisasi DPT"],
    answer: "Imunisasi Hepatitis B"
  },
  {
    question: "Seorang perempuan berusia 20 tahun ke rumah sakit dengan keluhan utama nyeri perut, paling berat di ulu hati. Pasien didiagnosa dengan ulkus peptikum DD gastritis. Salah satu etiologi gastritis adalah:",
    options: ["Asupan tinggi lemak trans dan kolesterol", "Aspirin dan NSAID", "Diet tinggi serat", "Omega 3", "Omega 6"],
    answer: "Aspirin dan NSAID"
  },
  {
    question: "Perbedaan organik antara inflammatory bowel disease (IBD) dan irritable bowel syndrome (IBS):",
    options: [
      "Adanya gangguan infeksi",
      "Adanya pemberian antibiotika yang berlebihan",
      "Komplikasi kanker pada saluran cerna",
      "Adanya lesi pada dinding saluran cerna",
      "Adanya gangguan psikosomatis"
    ],
    answer: "Adanya lesi pada dinding saluran cerna"
  },
  {
    question: "Seorang laki-laki 2 tahun datang ke puskesmas dengan keluhan perut kembung dan berkurang bila BAB sebelumnya harus dirangsang dengan memasukkan sabun mandi ke dalam anus. RT: ampulla collaps. Apakah diagnosis yang tepat?",
    options: ["Hirschprung disease", "Diverticulitis", "Atresia ani letak tinggi", "Crohn disease", "Invaginasi"],
    answer: "Hirschprung disease"
  },
  {
    question: "Seorang anak 10 tahun dibawa ke puskesmas dengan keluhan gatal-gatal dan kemerahan yang memanjang di punggung kaki kanannya. Malas memakai alas kaki. Eosinophil meningkat. Apakah diagnosa yang tepat?",
    options: ["Cutaneous larva migrans", "Taeniasis", "Lung migration", "Trichuriasis", "Ascariasis"],
    answer: "Cutaneous larva migrans"
  },
  {
    question: "Seorang laki-laki berusia 45 tahun datang ke poli RS dengan keluhan benjolan di anus. Benjolan keluar terlebih dulu sebelum keluar saat BAB. Disertai darah segar yang menetes. Benjolan dapat masuk secara spontan. Apa diagnosis yang paling mungkin pada pasien?",
    options: ["Prolapse rekti", "Hemoroid grade 3-4", "Hemoroid grade 1-2", "Abses peri anal", "Fistula peri anal"],
    answer: "Hemoroid grade 1-2"
  },
  {
    question: "Akalasia esofagus adalah:",
    options: ["Dinding esofagus ulserasi", "Gambaran mega esofagus", "Dilatasi esofagus di proksimal", "Dilatasi kardia esofagus", "Dinding esofagus rancu"],
    answer: "Dilatasi esofagus di proksimal"
  },
  {
    question: "Analisa cairan pleura tersebut dibawah ini merupakan ciri eksudat:",
    options: ["Kadar glukosa sama dengan plasma", "Test Rivalta positif", "Jumlah sel < 500", "Kadar LDH < 200 IU", "Protein < 3 gr/dl"],
    answer: "Test Rivalta positif"
  },
  {
    question: "Dugaan penyakit berikut yang memerlukan pemeriksaan kuman Helicobacter pylori, adalah:",
    options: ["Pankreatitis", "GERD", "Ulkus peptikum", "Hepatitis", "Sirosis hepatitis"],
    answer: "Ulkus peptikum"
  },
  {
    question: "Seorang bayi laki-laki berusia 8 bulan diantar oleh kedua orang tuanya ke IGD RS dengan keluhan muntah hingga 20 kali sehari, BAB berdarah hitam bercampur lendir. Pada pemeriksaan radiologi abdomen dijumpai coil spring dan tampak air fluid level. Apa diagnosa yang paling mungkin?",
    options: ["Invaginasi", "Hirschprung disease", "Ileus paralitik", "Enterocolitis nekrotikans", "Gastroenteritis"],
    answer: "Invaginasi"
  },
  {
    question: "Seorang perempuan umur 35 tahun datang dengan keluhan perut sering gembung dan makan cepat terasa penuh sudah sekitar 4 bulan. Pola BAB normal, tanda vital normal, nyeri tekan pada epigastrium. Pemeriksaan lab dan USG abdomen normal. Apakah diagnosis pada kasus diatas?",
    options: ["Dyspepsia", "Disfagia", "Odynophagia", "GERD", "IBS"],
    answer: "Dyspepsia"
  },
  {
    question: "Seorang laki-laki berusia 35 tahun datang ke puskesmas dengan keluhan benjolan di bekas laparotomi yang hilang timbul. Pada saat dioperasi isi kantong hernia adalah diverticulum Meckel. Apakah diagnosis yang tepat?",
    options: ["Hernia bochdalek", "Hernia littre", "Hernia spieghel", "Hernia lumbalis"],
    answer: "Hernia littre"
  },
  {
    question: "Seorang laki-laki berusia 24 tahun dibawa ke IGD dengan penurunan kesadaran. Sebelumnya kejang 4 jam yang lalu. Pasien pengguna obat-obatan terlarang. Pada pemeriksaan ekstremitas didapatkan kelumpuhan pada ekstremitas inferior. Apakah kemungkinan diagnosis pada pasien ini?",
    options: ["Cedera otak", "Toxoplasmosis", "Botulisme", "HIV", "Cedera tulang belakang"],
    answer: "Toxoplasmosis"
  },
  {
    question: "Seorang laki-laki usia 14 tahun datang ke poliklinik RS dengan keluhan mata kuning sejak 3 hari yang lalu. SGPT meningkat 3 kali lipat dari nilai normal, anti HAV IgM reaktif. Teman sebangku 1 minggu yang lalu juga dirawat di RS dengan keluhan yang sama. Diagnosis yang paling memungkinkan adalah:",
    options: ["Hepatitis A virus", "Hepatitis B virus", "Hepatitis C virus", "Hepatitis D virus"],
    answer: "Hepatitis A virus"
  },
  {
    question: "Seorang laki-laki berusia 34 tahun datang berobat dengan keluhan mencret bercampur darah. Dicurigai infeksi bakteri yang menyebabkan invasi epitel selaput lendir, mikroabses pada dinding usus besar, nekrosis selaput lendir, ulserasi superfisial, dan pembentukan pseudomembran. Apakah spesies yang menginfeksi pasien tersebut?",
    options: ["Streptococcus", "Mycobacterium", "Salmonella typosa", "Shigella dysentriae", "Escherichia coli"],
    answer: "Shigella dysentriae"
  },
  {
    question: "Seorang anak laki-laki berusia 4 bulan datang ke IGD RS dengan keluhan BAB cair selama 2 hari, tinja berbau asam. Gejala timbul sejak anak dikenalkan dengan susu formula sebelumnya anak minum ASI. Diagnosis yang paling mungkin adalah:",
    options: ["Intoleransi laktosa", "Susu formula tercemar bakteri patogen", "Konstipasi", "Diare yang disebabkan oleh rotavirus"],
    answer: "Intoleransi laktosa"
  },
  {
    question: "Seorang perempuan, 50 tahun datang ke poliklinik umum RS dengan keluhan benjolan di pusar, sejak melahirkan anak ke-5, 10 tahun yang lalu. Benjolan tidak dapat masuk kembali. Finger test (-). Apakah yang tepat untuk kasus pasien tersebut?",
    options: ["Hernia umbilikalis", "Hernia inkarserata", "Hernia femoralis", "Hernia omentum", "Hernia inguinalis"],
    answer: "Hernia inkarserata"
  },
  {
    question: "Seorang laki-laki berusia 30 tahun datang ke poli RS dengan keluhan nyeri saat BAB sejak 1 minggu. Nyeri dirasakan seperti tersayat benda tajam dan bertahan hingga 30 menit. Disertai darah segar. Kotoran saat BAB sering keras. Apa diagnosis yang paling mungkin?",
    options: ["Ulkus rektal", "Ulkus perianal", "Fisura anus", "Hemoroid grade 3-4", "Fistula anal"],
    answer: "Fisura anus"
  },
  {
    question: "Obat beta blocker yang biasanya digunakan untuk mengurangi tekanan portal dan perdarahan esofagus adalah:",
    options: ["Propranolol", "Atenolol", "Acebutolol", "Bisoprolol", "Sotalol"],
    answer: "Propranolol"
  },
  {
    question: "Seorang pria umur 55 tahun masuk RS dengan muntah darah dan BAB hitam sejak 1 hari. Dijumpai adanya spider naevi di dada, asites, eritema palmaris dan ginekomastia. Apakah diagnosis pada pasien di atas?",
    options: ["Kolelitiasis", "Hepatitis kronik", "Sirosis hepatis", "Fatty liver", "Hepatitis akut"],
    answer: "Sirosis hepatis"
  },
  {
    question: "Enzim ptyalin yang dihasilkan di kelenjar saliva memerlukan substrat:",
    options: ["Lemak", "Karbohidrat", "Mineral", "Vitamin", "Protein"],
    answer: "Karbohidrat"
  },
  {
    question: "Seorang perempuan berusia 55 tahun datang dengan keluhan rasa panas di dada, hilang timbul, selama 4 minggu. Sudah minum cimetidine dan antasida, belum berkurang. Hasil pemeriksaan endoskopi menunjukkan esofagitis. Untuk meningkatkan sekresi mukus dapat ditambahkan obat:",
    options: ["Domperidone", "Metoclopramide", "Alginate", "Sucralfate", "Antasida"],
    answer: "Sucralfate"
  },
  {
    question: "Seorang laki-laki berusia 45 tahun datang ke RS dengan keluhan nyeri di perut. Awalnya nyeri hanya di kanan saja tetapi kemudian menyebar ke seluruh perut. Tekanan darah mulai turun, suhu 39 derajat. Defans muskuler (+). Apakah diagnosis yang tepat?",
    options: ["Appendisitis kronis", "Appendisitis akut", "Pankreatitis", "Peritonitis", "Ileus obstruktif"],
    answer: "Peritonitis"
  },
  {
    question: "Seorang perempuan berusia 55 tahun datang ke puskesmas dengan keluhan rasa panas di dada, hilang timbul, selama 4 minggu. Sudah minum cimetidine dan antasida, belum berkurang. Hasil pemeriksaan endoskopi menunjukkan esofagitis. Obat rasional yang diresepkan:",
    options: ["Ranitidine + metopramide", "Rabeprazole + domperidone", "Bismuth", "Ranitidine", "Rabeprazole"],
    answer: "Rabeprazole + domperidone"
  },
  {
    question: "Seorang bayi laki-laki berusia 2 minggu datang ke IGD RS dengan keluhan muntah berwarna hijau, selama 2 hari belum buang air besar. Pada pemeriksaan colok dubur didapatkan pergerakan meconium melambat dan obstipasi berulang. Apakah diagnosis yang tepat?",
    options: ["Meconium plug syndrome", "Rectal stenosis", "Penyakit Hirschprung", "Anal membrane stenosis", "Meconium ileus"],
    answer: "Penyakit Hirschprung"
  },
  {
    question: "Seorang perempuan berusia 17 tahun datang ke IGD RS dengan keluhan kram perut sejak 1 jam. Pasien sejak kecil tidak suka minum susu. Sebelumnya pasien minum susu sapi di kafe. Mual serta perut kembung dikeluhkan. Apakah kemungkinan diagnosis pada pasien ini?",
    options: ["Intoleransi laktosa", "Sprue celiac", "Pankreatitis", "Penyakit Crohn", "Dyspepsia"],
    answer: "Intoleransi laktosa"
  },
  {
    question: "Organ-organ pada abdomen dibawah ini yang letaknya tidak berada pada kantong intraperitoneal adalah:",
    options: ["Lien", "Gaster", "Sebagian kolon", "Hepar", "Ginjal"],
    answer: "Ginjal"
  },
  {
    question: "Seorang laki-laki 29 tahun datang berobat dengan keluhan sakit pada perut kanan bawah sejak kemarin. Pada pemeriksaan palpasi dijumpai nyeri tekan pada titik Mc Burney. Pada abdomen bagian manakah yang dapat memberikan gejala nyeri tekan pada pasien tersebut?",
    options: ["Regio lumbalis dekster", "Regio iliaca sinister", "Regio epigastrium", "Regio iliaca dekster"],
    answer: "Regio iliaca dekster"
  },
  {
    question: "Seorang anak laki-laki berusia 2 bulan dibawa ke puskesmas dengan keluhan sumbing bibir dan langit (labiognatopalatoschizis unilateral sinistra komplit). Kapan usia pasien tersebut yang paling tepat dilakukan labioplasty?",
    options: ["10 tahun", "10 bulan", "10 minggu", "10 jam", "10 hari"],
    answer: "10 bulan"
  },
  {
    question: "Seorang laki-laki berusia 65 tahun mengeluh gangguan pencernaan setelah makan dan 'heart burn'. Sudah mendapat terapi PPI selama 6 bulan tapi keluhan tidak berkurang. Pada pemeriksaan endoskopi dijumpai benjolan pada bagian distal esofagus. Histopatologi: sel-sel atipik membentuk kelenjar dengan 'mucin pool' yang masif. Diagnosa pasien:",
    options: ["Lymphoma", "Squamous cell carcinoma", "Adenoma", "Mucinous adenocarcinoma arising in Barrett esophagus"],
    answer: "Mucinous adenocarcinoma arising in Barrett esophagus"
  },
  {
    question: "Seorang laki-laki berusia 20 tahun datang ke puskesmas dengan keluhan bengkak dan nyeri selangkangan kanan sejak 2 minggu. Keluhan disertai edema dan eritema, mual dan muntah:",
    options: ["Lifogranuloma veneralis", "Granul inguinal", "Hidrokel", "Hernia skrotalis", "Hernia inguinal"],
    answer: "Hernia inguinal"
  },
  {
    question: "Seorang bayi laki-laki berusia 3 minggu dibawa ibunya ke praktek dokter dengan keluhan testis membesar tiap kali bayinya menangis. Bayi mengalami demam 38,5°C. Pemeriksaan transluminasi (+). Apa diagnosis yang tepat?",
    options: ["Hidrokel", "Undescensus testis", "Torsio testis", "Hernia skrotalis", "Radang testis"],
    answer: "Hidrokel"
  },
  {
    question: "Larutan apa yang dipakai untuk pemeriksaan feses adalah:",
    options: ["Gentian violet", "Eosin 2%", "Brilliant Cresil Blue (BCB)", "Metilen blue", "KOH 10%"],
    answer: "Eosin 2%"
  },
  {
    question: "Diagnostik Gall Bladder Stone efektif 90-95%:",
    options: ["CT scan", "Ultrasonografi", "Cholangiogram", "X-ray", "Fungsi hati dan serum amilase"],
    answer: "Ultrasonografi"
  },
  {
    question: "Penularan virus hepatitis:",
    options: ["BCD fekal-oral", "ABE fekal-oral", "AEG fekal oral", "ABC parenteral", "ACG parenteral"],
    answer: "ABE fekal-oral"
  },
  {
    question: "Seorang perempuan berusia 22 tahun datang berobat ke RS dengan keluhan demam. Pemeriksaan laboratorium kultur gal positif. Apakah etiologi diagnosa pasien tersebut?",
    options: ["Mycobacterium", "Salmonella typosa", "Pneumokokus", "Streptococcus", "Escherichia coli"],
    answer: "Salmonella typosa"
  },
  {
    question: "Seorang wanita, usia 37 tahun bekerja sebagai marketing dengan keluhan sakit bagian perut. Sudah dilakukan operasi, endoskopi, dan kolonoskopi dengan hasil normal. Epigastric pain (+). Apakah diagnosis yang tepat?",
    options: ["Crohn's disease", "Inflammatory bowel disease", "Dispepsia tipe fungsional", "Irritable bowel syndrome (IBS)", "Ulcerative colitis"],
    answer: "Irritable bowel syndrome (IBS)"
  },
  {
    question: "Seorang anak laki-laki berusia 10 tahun dibawa ke puskesmas dengan keluhan gatal-gatal dan kemerahan yang memanjang di punggung kaki kanannya. Malas memakai alas kaki. Eosinophil meningkat. Bagaimana patofisiologi gatal-gatal kemerahan kasus diatas?",
    options: [
      "Tertelan telur infektif yang mengandung tinja penderita",
      "Larva filariform di tanah yang masuk melalui kulit kaki",
      "Termakan ikan yang mengandung serkaria",
      "Memakan daging sapi yang mengandung proglotid cacing",
      "Melalui kaki lipas atau lalat yang mengotori makanan manusia"
    ],
    answer: "Larva filariform di tanah yang masuk melalui kulit kaki"
  },
  {
    question: "Seorang bayi laki-laki berusia 6 bulan dibawa oleh ibunya ke IGD dengan keluhan sering tiba-tiba menangis karena sakit perut berulang disertai muntah dan BAB berlendir berwarna kemerahan. Pada pemeriksaan USG abdomen didapatkan massa dengan gambaran 'doughnut sign atau target sign'. Diagnosa yang tepat adalah?",
    options: ["Tumor intra abdomen", "Peritonitis", "Invaginasi", "Ileus obstruksi", "Volvulus"],
    answer: "Invaginasi"
  },
  {
    question: "Seorang perempuan berusia 55 tahun datang dengan keluhan rasa panas di dada, hilang timbul, selama 4 minggu. Sudah minum cimetidine dan antasida, belum berkurang. Hasil pemeriksaan endoskopi menunjukkan esofagitis. Untuk mencapai penyembuhan penyakit, anda perlu meresepkan obat PPI selama:",
    options: ["4 minggu", "1 minggu", "2 minggu", "5 hari", "3 minggu"],
    answer: "4 minggu"
  },
  {
    question: "Seorang bayi laki-laki berusia 2 minggu datang ke IGD RS dengan keluhan muntah berwarna hijau, 2 hari belum buang air besar. Pada abdomen bayi baru lahir terdapat usus yang keluar, membran (-), kantung (-). Kalau dipaksa dimasukkan dapat terjadi:",
    options: ["Volvulus", "Hipoksia", "Ileus paralitik", "Ileus obstruktif"],
    answer: "Ileus obstruktif"
  },
  {
    question: "Seorang bayi perempuan berusia 3 bulan datang ke IGD RS dengan keluhan seluruh badan timbul ruam kemerahan, mata berair dan merah setelah diberi susu formula standar. Diagnosa yang paling memungkinkan untuk kasus ini adalah:",
    options: ["Demam berdarah dengue", "Cacar air/varisela", "Alergi susu sapi", "Morbili"],
    answer: "Alergi susu sapi"
  },
  {
    question: "Glukokortikosteroid dapat digunakan untuk mengatasi peradangan pada IBD. Untuk mengatasi efek sampingnya dapat digantikan dengan obat:",
    options: ["Monoclonal antibody", "Anti TNF alpha", "Azathiopirin", "Sulfasalazin", "Methotrexate"],
    answer: "Azathiopirin"
  },
  {
    question: "Seorang perempuan berusia 70 tahun datang kerumah sakit dengan keluhan nyeri di daerah lambung, mual, anoreksia. Dari hasil pemeriksaan histopatologi tampak pelapis epitel mukosa tatah berlapis sebagian telah mengalami destruksi dengan kelompokan sel-sel yang sudah membesar yang sebagian membentuk kelenjar. Diagnosa pasien:",
    options: ["Squamous cell carcinoma", "Adenoma", "Adenocarcinoma gaster", "Lymphoma"],
    answer: "Adenocarcinoma gaster"
  },
  {
    question: "Seorang laki-laki berusia 34 tahun berobat ke dokter gigi dengan keluhan adanya benjolan pada gusi rahang atas kiri sejak 2 bulan. Pada pemeriksaan oral cavity dijumpai benjolan yang mudah berdarah namun tidak terdapat rasa nyeri pada gingival. Diagnosa pasien adalah:",
    options: ["Squamous cell carcinoma", "Gingivitis", "Epulis granulomatosa", "Adenoma"],
    answer: "Epulis granulomatosa"
  },
  {
    question: "Seorang laki-laki berusia 63 tahun datang ke puskesmas dengan keluhan sering nyeri abdomen, riwayat sering obstipasi, perut sering kembung. Bila defekasi sering disertai darah segar campur lendir dan terasa nyeri. Pemeriksaan yang dilakukan sebagai langkah awal untuk menegakkan diagnosa adalah:",
    options: ["Colok dubur", "Kolonoskopi total", "Foto polos abdomen tegak", "Angiografi mesenterial", "Barium enema double contrast"],
    answer: "Colok dubur"
  },
  {
    question: "Klinis karakteristik toksin Botulinum:",
    options: [
      "Dilatasi pupil yang menetap, hipersalivasi, kelumpuhan otot progresif",
      "Miosis pupil menetap, mukosa kering, kelumpuhan otot progresif, mortalitas tinggi",
      "Dilatasi pupil yang menetap, mukosa kering, kelumpuhan otot progresif, mortalitas rendah",
      "Dilatasi pupil yang menetap, mukosa kering, kelumpuhan otot progresif, mortalitas tinggi",
      "Dilatasi pupil yang reversibel, mukosa kering, kelumpuhan otot progresif, mortalitas tinggi"
    ],
    answer: "Dilatasi pupil yang menetap, mukosa kering, kelumpuhan otot progresif, mortalitas tinggi"
  },
  {
    question: "Seorang laki-laki berusia 1 bulan datang dibawa ibunya ke puskesmas dengan keluhan selalu muntah setiap kali menyusu. Bayi selalu terlihat lapar dan ingin menyusu kembali. Pada perabaan abdomen teraba massa kenyal berbentuk olive di bawah epigastrium. Apa kemungkinan diagnosis pada anak tersebut?",
    options: ["Ileus", "Tumor intrabdomen", "Intususepsi", "Volvulus", "Stenosis pilori"],
    answer: "Stenosis pilori"
  },
  {
    question: "Obat H2 receptor antagonist sebaiknya diberikan:",
    options: ["Sesudah makan pagi hari", "Sesudah makan", "Sebelum makan pagi hari", "Sebelum makan malam hari", "Pagi hari"],
    answer: "Sebelum makan malam hari"
  },
  {
    question: "Seorang laki-laki berusia 46 tahun datang ke praktek dokter dengan keluhan nyeri pada perut kanan atas sejak 3 bulan. Ibu pasien meninggal dunia pada umur 56 tahun karena muntah darah dan perut yang membuncit. Hepar teraba keras berbenjol, nyeri tekan (+), bruit (+). Apakah diagnosis yang tepat?",
    options: ["Hepatoma", "Limfoma", "Hepatitis kronis", "Abses hepar", "Fatty liver"],
    answer: "Hepatoma"
  },
  {
    question: "Seorang laki-laki berusia 40 tahun datang ke puskesmas dengan keluhan nyeri di bagian anus dan perut bagian bawah, disertai dorongan untuk BAB terus menerus. Riwayat sosial: pasien mempunyai pasangan sesama jenis. Apakah diagnosis yang paling mungkin?",
    options: ["Demam tifoid", "Appendisitis", "Proktitis", "Gastroenteritis", "Hemoroid interna"],
    answer: "Proktitis"
  },
  {
    question: "Seorang laki-laki berusia 20 tahun datang ke puskesmas dengan keluhan perut kembung, tidak bisa kentut dan tidak bisa buang air besar selama 2 hari. Pada auskultasi, terdapat metallic sound. Apakah diagnosis yang tepat?",
    options: ["Ileus paralitik", "Periapendicular abses", "Ileus obstruktif", "Peritonitis", "Appendisitis"],
    answer: "Ileus obstruktif"
  },
  {
    question: "Seorang anak perempuan berusia 3 tahun dirujuk dari RSUD ke RS kota dengan keluhan muntah darah, seluruh tubuh menguning, dan perut membesar. HBsAg (+), USG hepar mengalami fibrosis dan mengecil, permukaan tidak rata (nodul), asites. Diagnosis yang paling memungkinkan untuk kasus ini adalah:",
    options: ["Sirosis hepatis", "Batu empedu", "Hepatitis B", "Atresia bilier"],
    answer: "Sirosis hepatis"
  },
  {
    question: "Pemeriksaan mikroskopis menghitung jumlah sel leukosit dilakukan dengan memakai larutan:",
    options: ["Turk", "Giemsa", "Hayem", "Rees Ecker", "Na citrate 3,8%"],
    answer: "Turk"
  },
  {
    question: "Pengrusakan pada daerah lateral hipotalamus sangat berpengaruh pada keadaan dibawah ini, antara lain:",
    options: ["Kesulitan berkonsentrasi", "Gangguan tidur", "Kesulitan bernapas", "Kelemahan otot", "Gangguan nafsu makan"],
    answer: "Gangguan nafsu makan"
  },
  {
    question: "Seorang perempuan 50 tahun dibawa ke IGD RS dengan keluhan nyeri perut kanan atas sejak 4 jam yang lalu. Nyeri menjalar ke tulang belikat kanan. Murphys sign positif. Leukosit 14.500/mm3. Apakah kemungkinan diagnosis pada pasien ini?",
    options: ["Kolesistitis", "GERD", "Angina pektoris", "Gastritis", "Ulkus peptikum"],
    answer: "Kolesistitis"
  },
  {
    question: "Gambaran varises esofagus pada esofagogram:",
    options: ["Kerancuan mukosa", "Herring bone", "Cobble stone", "Filling defect", "Air fluid level"],
    answer: "Filling defect"
  },
  {
    question: "Fase deglutisi manakah yang melibatkan kontraksi lapisan otot longitudinal muskularis?",
    options: ["Buccal phase", "Voluntary phase", "Esophageal phase", "Semua diatas", "Pharyngeal phase"],
    answer: "Esophageal phase"
  },
  {
    question: "Stenosis pilorus hipertrofi:",
    options: ["Polip di pilorus", "Murphy sign", "Deformity", "Doughnut sign", "Rigidity"],
    answer: "Doughnut sign"
  },
  {
    question: "Seorang laki-laki berusia 30 tahun datang ke IGD RS dengan keluhan perut kembung tidak bisa BAB sejak 2 hari. 2 tahun yang lalu pernah operasi usus buntu. TD 70/40, perfusi dingin dan pucat basah. Penanganan yang awal adalah:",
    options: [
      "Dilakukan infus RL untuk rehidrasi",
      "Diberikan oksigenasi kateter hidung 4 L/m",
      "Dilakukan pemeriksaan foto rontgen abdomen",
      "Diberikan suntikan adrenalin 0,5 mg/i.m",
      "Pasang urin kateter"
    ],
    answer: "Dilakukan infus RL untuk rehidrasi"
  },
  {
    question: "Struktur manakah yang terletak di tempat kerongkongan menembus diafragma?",
    options: ["Esophageal hiatus", "Tidak ada jawaban yang benar", "Upper esophageal sphincter", "Lower esophageal sphincter", "Cardiac orifice"],
    answer: "Esophageal hiatus"
  },
  {
    question: "Pemeriksaan enzim untuk mendiagnosa pankreatitis yang lebih spesifik adalah:",
    options: ["SGOT", "SGPT", "CA 19-9", "Lipase", "Amilase"],
    answer: "Lipase"
  },
  {
    question: "Seorang laki-laki berusia 40 tahun datang dengan keluhan bercak putih di bagian bawah lidah sejak 1 minggu. Bercak tidak terasa nyeri. Riwayat merokok selama 20 tahun. Plak putih tidak bisa diangkat. Apakah diagnosis yang tepat?",
    options: ["Stomatitis jamur", "Oral trush", "Karsinoma sel skuamosa", "Leukoplakia", "Ulkus apthosa"],
    answer: "Leukoplakia"
  },
  {
    question: "Seorang perempuan 35 tahun datang ke poliklinik umum RS dengan keluhan nyeri ulu hati, rasa terbakar, sulit menelan, mual, dan muntah 2 kali. Pasien sudah mendapat ranitidin tapi tidak mengalami perbaikan. Apakah diagnosis yang paling tepat untuk kasus diatas?",
    options: ["GERD", "Kolelitiasis", "Dispepsia", "Kolesistitis", "Gastritis"],
    answer: "GERD"
  },
  {
    question: "Seorang perempuan berusia 55 tahun mengeluh nyeri abdomen atas dengan tinja seperti ter. Pada pemeriksaan endoskopi saluran cerna bagian atas terdapat massa sub-mukosa yang padat, licin, kekuningan. Pada pemeriksaan jaringan operasi menunjukkan sel-sel gelondong dengan sitoplasma bervakuola. Apa kemungkinan diagnosis yang paling mungkin?",
    options: ["Tumor stroma gastrointestinal", "Tukak peptik", "Adenokarsinoma lambung", "Limfoma lambung"],
    answer: "Tumor stroma gastrointestinal"
  },
  {
    question: "Seorang bayi baru lahir dengan berat badan 3000 gram usia 5 jam, seluruh badan menguning, bayi malas menghisap. Kadar bilirubin 20 mg/dL. Apakah komplikasi berat yang bisa terjadi pada bayi tersebut adalah:",
    options: ["Sesak napas", "Kernicterus", "Hipotermia", "Hipoglikemia"],
    answer: "Kernicterus"
  },
  {
    question: "Seorang wanita usia 37 tahun bekerja sebagai marketing dengan keluhan sakit bagian perut. Sudah dilakukan operasi, endoskopi, dan kolonoskopi dengan hasil normal. Epigastric pain (+). Apakah tatalaksana yang tepat untuk kasus di atas?",
    options: ["Berdasarkan gejala", "Atasi depresi", "Atasi psikosomatis", "Operasi", "Atasi infeksi"],
    answer: "Berdasarkan gejala"
  },
  {
    question: "Seorang perempuan berusia 37 tahun datang ke puskesmas dengan keluhan nyeri menelan walaupun hanya minum air putih. Pada pemeriksaan barium didapatkan gambaran 'paruh burung'. Apa diagnosis yang tepat?",
    options: ["Esofagia", "Esofagitis erosif", "Gastritis erosiva", "Akalasia", "Esofagitis ulseratif"],
    answer: "Akalasia"
  },
  {
    question: "Seorang pria berusia 21 tahun dicurigai pasien terinfeksi virus pada heparnya. Virus hepatitis yang menginfeksi ini sangat pandai merubah dirinya dengan cepat sehingga tubuh tidak dapat melawan virus dengan efektif. Apakah jenis virus yang menginfeksi pasien tersebut?",
    options: ["HEV", "HAV", "HBV", "HDV", "HCV"],
    answer: "HCV"
  },
  {
    question: "Seorang laki-laki berusia 45 tahun mengeluh nyeri abdomen dan buang air besar diare. Pada pemeriksaan histopatologi dijumpai gambaran polipoid dengan pelapis epitel kuboid, inti bulat, kromatin halus, kelenjar bentuk bulat tubular. Apa kemungkinan diagnosis yang paling mungkin?",
    options: ["Gastritis", "Hiperplasia polip", "Adenomatous polip", "Adenokarsinoma"],
    answer: "Adenomatous polip"
  },
  {
    question: "Seorang perempuan berusia 55 tahun mengeluh nyeri abdomen. Pada pemeriksaan histopatologi dijumpai gambaran kelenjar-kelenjar dengan bentuk yang panjang-panjang dan sebagian ada gambaran bunga kol, sel-sel sudah mengalami displasia. Apa kemungkinan diagnosis yang paling mungkin?",
    options: ["Villous adenoma", "Gastritis", "Adenomatous polip", "Limfoma"],
    answer: "Villous adenoma"
  },
  {
    question: "Seorang bayi laki-laki berusia 5 minggu datang berobat ke klinik diantar oleh ibunya. Ibu sebelum kehamilan pernah dirawat inap karena infeksi virus. Apakah jenis virus menginfeksi anak tersebut?",
    options: ["HAV", "HDV", "HEV", "HBV", "HCV"],
    answer: "HBV"
  },
  {
    question: "Seorang pria berusia 19 tahun datang ke praktek dengan keluhan mencret. Mencret dengan konsistensi lembek sebanyak 3 kali. Feses terlihat berlendir berdarah. Dari pemeriksaan fisik dicurigai infeksi bakteri. Apakah bakteri yang menginfeksi pasien tersebut?",
    options: ["Salmonella", "Shigella dysentriae", "Candida albicans", "Mycobacterium tuberculosis", "E. coli"],
    answer: "Shigella dysentriae"
  },
  {
    question: "Seorang perempuan berusia 47 tahun dibawa ke IGD RS dengan keluhan nyeri ulu hati sejak 3 hari yang lalu. Nyeri seperti ditusuk-tusuk dan hilang timbul. Nyeri tekan epigastrium (+). Apakah diagnosis yang paling mungkin untuk kasus di atas?",
    options: ["Gastritis", "Kolelitiasis", "Kolesistitis", "Apendisitis", "Hepatitis"],
    answer: "Gastritis"
  },
  {
    question: "Seorang bayi laki-laki berusia 18 bulan datang berobat ke klinik dengan keluhan mencret. Feses encer, dialami 5 kali sejak pagi tadi. Minggu lalu juga mengalami keluhan yang sama namun sembuh dengan sendirinya. Tidak ada demam dan dehidrasi. Apakah etiologi dari keluhan pasien?",
    options: [
      "E. Coli intestinal",
      "E. Coli enterohaemoragik",
      "E. Coli enterotoksigenik",
      "E. Coli enteroinvasif",
      "E. Coli enteropatogenik"
    ],
    answer: "E. Coli enteropatogenik"
  },
  {
    question: "Pemeriksaan yeyunum dan ileum dengan:",
    options: ["USG", "Barium follow through", "Polos abdomen", "Barium swallow", "Barium enema"],
    answer: "Barium follow through"
  },
  {
    question: "Seorang anak laki-laki berusia 4 bulan, datang ke IGD RS dengan diare cair selama 2 hari, tinja berbau asam. Gejala timbul sejak anak dikenalkan dengan susu formula. Dari kasus di atas pemeriksaan penunjang yang paling tepat untuk menegakkan diagnosis tersebut adalah:",
    options: ["Darah lengkap", "Foto polos abdomen", "Uji hidrogen nafas (breath hydrogen test)", "Kultur feses"],
    answer: "Uji hidrogen nafas (breath hydrogen test)"
  },
  {
    question: "Pertanda serologi virus hepatitis berikut yang menyatakan kekebalan atau imunitas terhadap infeksi virus hepatitis B, adalah:",
    options: ["Anti HBs", "Anti HBc IgM", "HBeAg", "Anti HBe", "HBV-DNA"],
    answer: "Anti HBs"
  },
  {
    question: "Seorang laki-laki berusia 56 tahun datang ke praktek anda dengan keluhan perut membesar, gembung dan tidak ada nafsu makan, yang telah berlangsung 2 minggu. Seminggu yang lalu pernah keluar sedikit darah dari mulut. Hasil pemeriksaan USG menunjukkan liver cirrhosis dan ascites. Apakah pengobatan terhadap komplikasi perdarahan dapat diberikan?",
    options: ["Somatostatin", "Beta bloker", "Somatostatin dan beta bloker", "Spironolakton", "Furosemide"],
    answer: "Somatostatin dan beta bloker"
  },
  {
    question: "Komplikasi utama pankreatitis:",
    options: ["Hipotensi, hipovolemik", "Hipoglikemia", "DIC", "GI bleeding", "Atelectasis, pneumonia"],
    answer: "Hipotensi, hipovolemik"
  },
  {
    question: "Penyakit Hirschprung pada gambaran radiologi:",
    options: ["Ada coil spring", "Ada tanda-tanda pneumoperitoneum", "Ada herring bone", "Bagian proksimal dilatasi", "Ada multiple air fluid level"],
    answer: "Bagian proksimal dilatasi"
  },
  {
    question: "Seorang laki-laki berusia 25 tahun datang dengan keluhan BAB berdarah merah segar sejak 3 hari. Pasien didiagnosis dengan Crohn's disease. Jenis lemak yang dianjurkan adalah:",
    options: ["Short chain fatty acid", "Kolesterol", "Medium chain triglyceride", "Lemak trans", "Long chain triglyceride"],
    answer: "Medium chain triglyceride"
  },
  {
    question: "Seorang anak perempuan berusia 3 tahun datang dengan keluhan muntah tiap kali diberi makan atau minum sejak 6 bulan yang lalu. Anak mengalami penurunan berat badan. Pemeriksaan penunjang untuk menegakkan diagnosis penyakit tersebut adalah:",
    options: ["pH probe (12-24 jam)", "USG abdomen", "CT scan abdomen", "Foto polos abdomen"],
    answer: "pH probe (12-24 jam)"
  },
  {
    question: "Seorang anak laki-laki berusia 10 tahun dibawa ke puskesmas dengan keluhan gatal-gatal dan kemerahan yang memanjang di punggung kaki kanannya. Malas memakai alas kaki. Eosinophil meningkat. Terinfeksi apakah kira-kira anak ini?",
    options: ["Ascaris lumbricoides", "Taenia saginata", "Trichuris trichiura", "Ancylostoma duodenale", "Wucheria bancrofti"],
    answer: "Ancylostoma duodenale"
  },
  {
    question: "Seorang anak perempuan berusia 3 tahun datang ke puskesmas dengan keluhan muntah tiap kali diberi makan atau minum sejak 6 bulan yang lalu. Anak mengalami penurunan berat badan. Dari gejala di atas diagnosis yang paling mendekati adalah:",
    options: ["Trauma kapitis", "Keracunan makanan", "Gastroesofageal reflux disease (GERD)", "Dyspepsia"],
    answer: "Gastroesofageal reflux disease (GERD)"
  },
  {
    question: "Seorang perempuan umur 44 tahun mengeluh sakit perut kanan atas, hilang timbul, tanpa disertai demam. Sehari sebelumnya pasien mengkonsumsi makanan dari restoran cepat saji. Kolesterol 280 mg/dl. Apakah diagnosis pada kasus di atas?",
    options: ["Gastritis", "Kolelitiasis", "Pankreatitis", "Kolesistitis", "Hepatitis"],
    answer: "Kolelitiasis"
  },
  {
    question: "Seorang wanita berusia 22 tahun datang berobat dengan keluhan mencret 7 kali sejak tadi pagi. Mencret dengan konsistensi air muncrat dan perut gembung. Perut terasa tidak nyaman setelah makan di warung. Dicurigai diare yang disebabkan oleh infeksi bakteri. Apakah bakteri yang menginfeksi pasien tersebut?",
    options: ["E. coli", "Clostridium tetani", "Shigella dysentriae", "Salmonella", "Herpes virus"],
    answer: "E. coli"
  },
  {
    question: "Seorang laki-laki berusia 60 tahun datang ke poli RS dengan keluhan massa yang keluar dari anus sejak 8 tahun. Massa semakin besar dan tidak masuk setelah BAB. Permukaan massa merah mengkilap dan lembab. Apa diagnosa yang paling mungkin?",
    options: ["Hemoroid grade 3-4", "Prolaps rekti", "Proktitis", "Intususepsi", "Karsinoma rekti"],
    answer: "Prolaps rekti"
  }
];