export interface Barangay {
  name: string;
  district: number;
  classification: 'Urban' | 'Rural';
  captain: string;
  skChairman: string;
}

export const BARANGAYS: Barangay[] = [
  // District 1 (8)
  { name: 'Ambayat 1st', district: 1, classification: 'Rural', captain: 'Mr. Genaro M. Lamo', skChairman: 'Renz P. Lucero' },
  { name: 'Ambayat 2nd', district: 1, classification: 'Rural', captain: 'Mr. Maximiano H. Basilio Jr.', skChairman: 'Rodelyn Mae D. Bibanco' },
  { name: 'Managos', district: 1, classification: 'Rural', captain: 'Mr. Onofre P. Manuel', skChairman: 'Mara Judife P. Lopezmarit' },
  { name: 'Pugo', district: 1, classification: 'Rural', captain: 'Mr. Leo M. Junio', skChairman: 'Jonalyn D. Odon' },
  { name: 'San Vicente', district: 1, classification: 'Rural', captain: 'Mr. Crisostomo M. Bato', skChairman: 'Trenz Jaye A. Trinidad' },
  { name: 'Tampog', district: 1, classification: 'Rural', captain: 'Mr. Roldandino F. Agabao', skChairman: 'Randy C. Idos' },
  { name: 'Warding', district: 1, classification: 'Rural', captain: 'Mr. Fernando E. Dela Cruz', skChairman: 'Aljon A. Aglosolos' },
  { name: 'Wawa', district: 1, classification: 'Rural', captain: 'Mr. Pepito D. Mejia', skChairman: 'John Patrick A. Odon' },

  // District 2 (9)
  { name: 'Bongato East', district: 2, classification: 'Rural', captain: 'Mr. Rolando G. Manlongat', skChairman: 'Kate Diane R. Alvarez' },
  { name: 'Bongato West', district: 2, classification: 'Rural', captain: 'Mr. Alfonso S. Bernardo', skChairman: 'Arjay Alvarez' },
  { name: 'Iton', district: 2, classification: 'Rural', captain: 'Mr. Roderick T. Casingal', skChairman: 'Joseph E. Junio' },
  { name: 'Manambong Sur', district: 2, classification: 'Rural', captain: 'Mr. Alain N. Lacerna', skChairman: 'RV Lanorio' },
  { name: 'Manambong Norte', district: 2, classification: 'Rural', captain: 'Mr. Freddie R. Junio', skChairman: 'Alyssa J. De Vera' },
  { name: 'Manambong Parte', district: 2, classification: 'Rural', captain: 'Mr. Romeo F. Macaraeg', skChairman: 'Daisy Joy M. Dulay' },
  { name: 'Pantol', district: 2, classification: 'Rural', captain: 'Mr. Jose G. Perez', skChairman: 'Mercy Angel O. Lobiano' },
  { name: 'Paragos', district: 2, classification: 'Rural', captain: 'Mr. Manuel R. Ragos', skChairman: 'Juan Carlos M. Gabriel' },
  { name: 'San Gabriel 2nd', district: 2, classification: 'Rural', captain: 'Mr. Gildo A. Madronio', skChairman: 'Albert Moises G. Daligdig' },

  // District 3 (8)
  { name: 'Amancosiling Norte', district: 3, classification: 'Rural', captain: 'Mr. Almario D. Ventura', skChairman: 'Liezl S. Lavariaz' },
  { name: 'Amancosiling Sur', district: 3, classification: 'Rural', captain: 'Mr. Alexander J. Favi', skChairman: 'Mc Kimson A. Pinto' },
  { name: 'Bical Norte', district: 3, classification: 'Rural', captain: 'Mr. Jessie S. Abalos', skChairman: 'Rosil L. Cayabyab' },
  { name: 'Bical Sur', district: 3, classification: 'Rural', captain: 'Mr. Noli G. Matabang', skChairman: 'Reymundo C. Jimenez' },
  { name: 'Buayaen', district: 3, classification: 'Rural', captain: 'Mr. Alexander V. Barrogo', skChairman: 'John Rey A. Dela Cruz' },
  { name: 'Sancagulis', district: 3, classification: 'Rural', captain: 'Mr. Marcelo C. Caniezo', skChairman: 'Zyrine C. Sabio' },
  { name: 'San Gabriel 1st', district: 3, classification: 'Rural', captain: 'Mr. Bonifacio G. Laza', skChairman: 'Arvin V. Lorenzana' },
  { name: 'Telbang', district: 3, classification: 'Rural', captain: 'Mr. Carlos Sta. Teresa', skChairman: 'Pearlene Joy S. Surait' },

  // District 4 (8)
  { name: 'Apalen', district: 4, classification: 'Rural', captain: 'Mr. Renante A. Agustin', skChairman: 'Alaiza Mae F. Alonzo' },
  { name: 'Carungay', district: 4, classification: 'Rural', captain: 'Mr. Virgilio T. Romano', skChairman: 'Christian Joy R. Quijalvo' },
  { name: 'Darawey', district: 4, classification: 'Rural', captain: 'Mr. Fidel F. Pardales', skChairman: 'Aira M. Zacarias' },
  { name: 'Dusoc', district: 4, classification: 'Rural', captain: 'Mr. Ricky P. Penullar', skChairman: 'Jenelyn L. Iquin' },
  { name: 'Hermoza', district: 4, classification: 'Rural', captain: 'Mr. Frankie D. Catalan', skChairman: 'Mariane Joshia O. Ercilla' },
  { name: 'Malioer', district: 4, classification: 'Rural', captain: 'Mr. Oscar A. Padua', skChairman: 'Nelgin M. Balansay' },
  { name: 'Pangdel', district: 4, classification: 'Rural', captain: 'Mr. Onofre P. Romano', skChairman: 'Jake A. Labrador' },
  { name: 'Tatarac', district: 4, classification: 'Rural', captain: 'Mr. Guillermo M. Gabriel', skChairman: 'Cindy R. Grospe' },

  // District 5 (8)
  { name: 'Caturay', district: 5, classification: 'Rural', captain: 'Mr. Virgilio T. Romano', skChairman: 'Christian Joy R. Quijalvo' },
  { name: 'Idong', district: 5, classification: 'Rural', captain: 'Mr. Romeo A. Andalis', skChairman: 'Sharmaine F. Rega' },
  { name: 'Inanlorenza', district: 5, classification: 'Rural', captain: 'Mr. Orlando C. Yome', skChairman: 'Edric G. Lacsamana' },
  { name: 'Inirangan', district: 5, classification: 'Rural', captain: 'Mr. Jonathan S. Espejo', skChairman: 'Orlan Kyle C. Dela Cruz' },
  { name: 'Maigpa', district: 5, classification: 'Rural', captain: 'Mr. Leodovico M. Soriano', skChairman: 'Gerald B. Jimenez' },
  { name: 'Reynado', district: 5, classification: 'Rural', captain: 'Mr. Joselito S. Sabangan', skChairman: 'Jose Mari M. Arcinas' },
  { name: 'Sanlibo', district: 5, classification: 'Rural', captain: 'Ms. Luzviminda V. Tamondong', skChairman: 'Carla M. Macaraeg' },
  { name: 'Tanolong', district: 5, classification: 'Rural', captain: 'Ms. Gloria C. Solomon', skChairman: 'Kenly C. Frias' },

  // District 6 (8)
  { name: 'Balaybuaya', district: 6, classification: 'Rural', captain: 'Mr. Ronelio F. Garcia', skChairman: 'Allan Paul G. Lavarias' },
  { name: 'Batangcaoa', district: 6, classification: 'Rural', captain: 'Mr. Ricardo S. Doria', skChairman: 'Jack M. Lavarias' },
  { name: 'Beleng', district: 6, classification: 'Rural', captain: 'Mr. Leopoldo J. Ocampo', skChairman: 'Denver M. Ocampo' },
  { name: 'Langiran', district: 6, classification: 'Rural', captain: 'Mr. Gerard S. Carungay', skChairman: 'Rongie S. Panoncio' },
  { name: 'Macayocayo', district: 6, classification: 'Rural', captain: 'Mr. Mario G. Cariño', skChairman: 'Maricel B. Rosario' },
  { name: 'Malimpec', district: 6, classification: 'Rural', captain: 'Mr. Richard S. Pulhin', skChairman: 'Evander G. Cayabyab' },
  { name: 'Tococ East', district: 6, classification: 'Rural', captain: 'Mr. Roy V. Camacho', skChairman: 'Kevin D.C. Alarin' },
  { name: 'Tococ West', district: 6, classification: 'Rural', captain: 'Mr. Elpidio U. Doloque', skChairman: 'Mark V. De Vera' },

  // District 7 (8)
  { name: 'Alinggan', district: 7, classification: 'Rural', captain: 'Mr. John Benedict A. Junio', skChairman: 'Liezl I. Mendoza' },
  { name: 'Amanperez', district: 7, classification: 'Rural', captain: 'Ms. Gina P. Bautista', skChairman: 'Marycar Jane P. Asuncion' },
  { name: 'Asin', district: 7, classification: 'Rural', captain: 'Mr. Claro A. Taguiang', skChairman: 'Russel A. Aquino' },
  { name: 'Banaban', district: 7, classification: 'Rural', captain: 'Mr. Romeo S. Caranto', skChairman: 'Christian C. Bustarde' },
  { name: 'Bani', district: 7, classification: 'Rural', captain: 'Mr. Rodelito F. Bautista', skChairman: 'Reynante T. Ramos' },
  { name: 'Duera', district: 7, classification: 'Rural', captain: 'Mr. Carlito E. Soriano', skChairman: 'Reychel T. Galolo' },
  { name: 'Ligue', district: 7, classification: 'Rural', captain: 'Mr. Luis S. Castro', skChairman: 'Melody T. Calugay' },
  { name: 'Sapang', district: 7, classification: 'Rural', captain: 'Mr. Vicente C. De Leon', skChairman: 'Jempol A. Agas' },

  // District 8 (9)
  { name: 'Ataynan', district: 8, classification: 'Rural', captain: 'Mr. Alejandro A. Legaspi', skChairman: 'Wowwie D. Apilado' },
  { name: 'Bacnono', district: 8, classification: 'Rural', captain: 'Mr. Lito F. Lopez', skChairman: 'John Francis A. Ferrer' },
  { name: 'Buenlag 1st', district: 8, classification: 'Rural', captain: 'Mr. Rufo R. Junio', skChairman: 'Alejandre T. Junio' },
  { name: 'Buenlag 2nd', district: 8, classification: 'Rural', captain: 'Mr. Eligio L. Calimlim, Jr.', skChairman: 'Jovanie A. Santos' },
  { name: 'Mangayao', district: 8, classification: 'Rural', captain: 'Mr. Romeo D. Junio', skChairman: 'Govani Cando' },
  { name: 'Nalsian Norte', district: 8, classification: 'Rural', captain: 'Mr. Victorino S. Payomo', skChairman: 'Kaye Ann L. Garcia' },
  { name: 'Nalsian Sur', district: 8, classification: 'Rural', captain: 'Mr. George E. Balbin', skChairman: 'Khing-Ruel R. Lucido' },
  { name: 'Tambac', district: 8, classification: 'Rural', captain: 'Mr. Bienvinido B. Junio', skChairman: 'Calvin Joshua J. Macaso' },
  { name: 'Tamaro', district: 8, classification: 'Rural', captain: 'Mr. Renato S. Soriano', skChairman: 'Gabriel Tristan P. Fernandez' },

  // District 9 — Urban / Poblacion (11)
  { name: 'Cadre Site', district: 9, classification: 'Urban', captain: 'Mr. Roberto E. Soriano', skChairman: 'Erica Joy B. Odon' },
  { name: 'Magsaysay', district: 9, classification: 'Urban', captain: 'Ms. George D. Friaz', skChairman: 'Mendel D. Reloza' },
  { name: 'M.H. del Pilar', district: 9, classification: 'Urban', captain: 'Mr. Salvador B. Estrada', skChairman: 'Aldron L. Rives' },
  { name: 'Poblacion Sur', district: 9, classification: 'Urban', captain: 'Mr. Manolito G. Salazar', skChairman: 'Jomarie P. Palaming' },
  { name: 'Zone I (Poblacion)', district: 9, classification: 'Urban', captain: 'Ms. Judith E. Ramos', skChairman: 'Ranijane R. Cayabyab' },
  { name: 'Zone II (Poblacion)', district: 9, classification: 'Urban', captain: 'Mr. Ruel L. Layacan', skChairman: 'Jason King A. Malicdem' },
  { name: 'Zone III (Poblacion)', district: 9, classification: 'Urban', captain: 'Mr. Danilo J. Yauco', skChairman: 'Butch Meljohn S. Cayabyab' },
  { name: 'Zone IV (Poblacion)', district: 9, classification: 'Urban', captain: 'Mr. Frederick F. Lomibao, Jr.', skChairman: 'Crisanto M. Petonio' },
  { name: 'Zone V (Poblacion)', district: 9, classification: 'Urban', captain: 'Mr. Roberto S. Castillo', skChairman: 'Gervin Karl M. Flores' },
  { name: 'Zone VI (Poblacion)', district: 9, classification: 'Urban', captain: 'Mr. Manny S. Lopez', skChairman: 'Angel G. Soriano' },
  { name: 'Zone VII (Poblacion)', district: 9, classification: 'Urban', captain: 'Mr. Alfredo DG. Datuin', skChairman: 'Joy M. Macaranas' },
];
