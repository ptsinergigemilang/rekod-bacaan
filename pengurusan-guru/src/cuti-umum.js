// Cuti umum Malaysia: tarikh|nama|kod negeri (kosong = semua negeri). Dijana daripada pakej Python "holidays" 0.111,
// dengan tambahan cuti ganti 1 dan 8 Jun 2027. Tambah tahun baharu di sini dan kemas kini HINGGA_UMUM.
export const HINGGA_UMUM=2027;
export const NEGERI={'01': 'Johor', '02': 'Kedah', '03': 'Kelantan', '04': 'Melaka', '05': 'Negeri Sembilan', '06': 'Pahang', '07': 'Pulau Pinang', '08': 'Perak', '09': 'Perlis', '10': 'Selangor', '11': 'Terengganu', '12': 'Sabah', '13': 'Sarawak', '14': 'Kuala Lumpur', '15': 'Labuan', '16': 'Putrajaya'};
export const UMUM=`2026-12-24|Sehari sebelum Krismas|12
2026-12-25|Hari Krismas|
2026-12-27|Cuti ganti Hari Krismas|02
2027-01-01|Tahun Baharu|04 05 06 07 08 10 12 13 14 15 16
2027-01-06|Israk dan Mikraj|02 05 09 11
2027-01-14|Hari Keputeraan Yang di-Pertuan Besar Negeri Sembilan|05
2027-01-22|Hari Thaipusam|01 05 07 08 10 14 16
2027-02-01|Hari Wilayah Persekutuan|14 15 16
2027-02-06|Tahun Baharu Cina|
2027-02-07|Tahun Baharu Cina (Hari Kedua)|
2027-02-08|Awal Ramadan|01 02
2027-02-08|Cuti ganti Tahun Baharu Cina|03 11
2027-02-08|Cuti ganti Tahun Baharu Cina (Hari Kedua)|04 05 06 07 08 09 10 12 13 14 15 16
2027-02-09|Cuti ganti Tahun Baharu Cina (Hari Kedua)|01
2027-02-20|Hari Pengisytiharan Tarikh Kemerdekaan|04
2027-02-24|Hari Nuzul Al-Quran|03 06 07 08 09 10 11 14 15 16
2027-03-04|Hari Ulang Tahun Pertabalan Sultan Terengganu|11
2027-03-10|Hari Raya Aidilfitri|
2027-03-11|Hari Raya Aidilfitri (Hari Kedua)|
2027-03-12|Hari Raya Aidilfitri (Hari Ketiga)|04
2027-03-23|Hari Keputeraan Sultan Johor|01
2027-03-26|Good Friday|12 13
2027-03-30|Hari Jadi Yang di-Pertua Negeri Sabah|12
2027-04-26|Hari Keputeraan Sultan Terengganu|11
2027-05-01|Hari Pekerja|
2027-05-02|Cuti ganti Hari Pekerja|03 11
2027-05-16|Hari Arafah|03 11
2027-05-17|Hari Raya Aidiladha|
2027-05-17|Hari Ulang Tahun Keputeraan Raja Perlis|09
2027-05-18|Hari Raya Aidiladha (Hari Kedua)|02 03 09 11
2027-05-20|Hari Wesak|
2027-05-22|Hari Hol Sultan Pahang|06
2027-05-30|Pesta Kaamatan|12 15
2027-05-31|Pesta Kaamatan|12 15
2027-06-01|Cuti ganti Pesta Kaamatan|12
2027-06-01|Hari Gawai Dayak|13
2027-06-02|Hari Gawai Dayak|13
2027-06-06|Awal Muharam|
2027-06-07|Hari Keputeraan Agong|
2027-06-08|Cuti ganti Awal Muharam|01 04 05 06 07 08 09 10 12 13 14 15 16
2027-06-20|Hari Keputeraan Sultan Kedah|02
2027-07-07|Hari Ulang Tahun Perisytiharan Tapak Warisan Dunia|07
2027-07-10|Hari Jadi Yang di-Pertua Negeri Pulau Pinang|07
2027-07-11|Hari Hol Almarhum Sultan Iskandar|01
2027-07-22|Hari Sarawak|13
2027-07-30|Hari Keputeraan Sultan Pahang|06
2027-08-15|Maulidur Rasul|
2027-08-16|Cuti ganti Maulidur Rasul|01 04 05 06 07 08 09 10 12 13 14 15 16
2027-08-24|Hari Jadi Yang di-Pertua Negeri Melaka|04
2027-08-31|Hari Kebangsaan|
2027-09-16|Hari Malaysia|
2027-09-29|Hari Keputeraan Sultan Kelantan|03
2027-09-30|Hari Keputeraan Sultan Kelantan|03
2027-10-09|Hari Jadi Yang di-Pertua Negeri Sarawak|13
2027-10-28|Hari Deepavali|01 02 03 04 05 06 07 08 09 10 11 12 14 15 16
2027-11-05|Hari Keputeraan Sultan Perak|08
2027-12-11|Hari Keputeraan Sultan Selangor|10
2027-12-24|Sehari sebelum Krismas|12
2027-12-25|Hari Krismas|
2027-12-26|Cuti ganti Hari Krismas|03
2027-12-26|Israk dan Mikraj|02 05 09 11
2027-12-27|Cuti ganti Hari Krismas|11
2027-12-27|Cuti ganti Israk dan Mikraj|05 09`.split('\n').map(x=>{const[t,n,k]=x.split('|');return{t,n,k:k?k.split(' '):null}});
