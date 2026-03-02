import { useSearchParams, useLoaderData } from 'react-router-dom';

export interface Province {
  id: number;
  name: string;
}

export interface Regency {
  id: number;
  name: string;
  province_id: number;
}

export interface District {
  id: number;
  name: string;
  regency_id: number;
}

export interface RegionData {
  province: Province[];
  regencies: Regency[];
  district: District[];
}

export async function regionLoader(): Promise<RegionData> {
  // Mengambil data dummy 
  const response = await fetch('/data/indonesia_regions.json');
  if (!response.ok) {
    throw new Error('Gagal memuat data wilayah');
  }
  return (await response.json()) as RegionData;
}

export default function FilterPage() {
  const data = useLoaderData() as RegionData;
  const [searchParams, setSearchParams] = useSearchParams();

  const selectedProvinceId = searchParams.get('province') || '';
  const selectedRegencyId = searchParams.get('regency') || '';
  const selectedDistrictId = searchParams.get('district') || '';

  const availableRegencies = data.regencies.filter(
    (r) => r.province_id.toString() === selectedProvinceId
  );
  const availableDistricts = data.district.filter(
    (d) => d.regency_id.toString() === selectedRegencyId
  );

  const provinceName = data.province.find((p) => p.id.toString() === selectedProvinceId)?.name;
  const regencyName = data.regencies.find((r) => r.id.toString() === selectedRegencyId)?.name;
  const districtName = data.district.find((d) => d.id.toString() === selectedDistrictId)?.name;

  // -- HANDLERS --
  const handleProvinceChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value;
    if (val) {
      setSearchParams({ province: val }); // Otomatis reset regency & district
    } else {
      setSearchParams({});
    }
  };

  const handleRegencyChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value;
    if (val) {
      setSearchParams({ province: selectedProvinceId, regency: val }); // Otomatis reset district
    } else {
      setSearchParams({ province: selectedProvinceId });
    }
  };

  const handleDistrictChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value;
    if (val) {
      setSearchParams({
        province: selectedProvinceId,
        regency: selectedRegencyId,
        district: val,
      });
    } else {
      setSearchParams({ province: selectedProvinceId, regency: selectedRegencyId });
    }
  };

  const handleReset = () => {
    setSearchParams({});
  };

  return (
    <div className="flex min-h-screen bg-[#F8FAFC] font-sans text-slate-800">
      {/* SIDEBAR */}
      <aside className="w-[320px] bg-white border-r border-slate-200 p-8 flex flex-col gap-8 shadow-sm z-10">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-50 rounded-full text-blue-500">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
            </svg>
          </div>
          <h1 className="font-bold text-lg">Frontend Assessment</h1>
        </div>

        <div className="flex flex-col gap-6">
          <p className="text-xs font-semibold text-slate-400 tracking-wider">FILTER WILAYAH</p>

          <div className="flex flex-col gap-2">
            <label className="text-xs font-bold text-slate-500">PROVINSI</label>
            <div className="relative">
              <select
                name="province"
                value={selectedProvinceId}
                onChange={handleProvinceChange}
                className="w-full appearance-none border border-slate-300 rounded-lg py-2.5 pl-4 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
              >
                <option value="">Pilih Provinsi</option>
                {data.province.map((p) => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </select>
              <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-slate-400">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-xs font-bold text-slate-500">KOTA/KABUPATEN</label>
            <div className="relative">
              <select
                name="regency"
                value={selectedRegencyId}
                onChange={handleRegencyChange}
                disabled={!selectedProvinceId}
                className="w-full appearance-none border border-slate-300 rounded-lg py-2.5 pl-4 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white disabled:bg-slate-50 disabled:text-slate-400"
              >
                <option value="">Pilih Kota/Kabupaten</option>
                {availableRegencies.map((r) => (
                  <option key={r.id} value={r.id}>{r.name}</option>
                ))}
              </select>
              <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-slate-400">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-xs font-bold text-slate-500">KECAMATAN</label>
            <div className="relative">
              <select
                name="district"
                value={selectedDistrictId}
                onChange={handleDistrictChange}
                disabled={!selectedRegencyId}
                className="w-full appearance-none border border-slate-300 rounded-lg py-2.5 pl-4 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white disabled:bg-slate-50 disabled:text-slate-400"
              >
                <option value="">Pilih Kecamatan</option>
                {availableDistricts.map((d) => (
                  <option key={d.id} value={d.id}>{d.name}</option>
                ))}
              </select>
              <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-slate-400">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
              </div>
            </div>
          </div>

          <button
            onClick={handleReset}
            className="mt-4 flex items-center justify-center gap-2 w-full py-2.5 border border-slate-300 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            RESET
          </button>
        </div>
      </aside>

      {/* CONTENT AREA */}
      <div className="flex-1 flex flex-col">
        {/* BREADCRUMB */}
        <div className="breadcrumb px-8 py-5 border-b border-slate-200 bg-white text-sm font-semibold text-slate-400 flex items-center gap-2">
          <span>Indonesia</span>
          {provinceName && (
             <><span className="text-slate-300">›</span> <span className={!regencyName ? "text-blue-500" : ""}>{provinceName}</span></>
          )}
          {regencyName && (
             <><span className="text-slate-300">›</span> <span className={!districtName ? "text-blue-500" : ""}>{regencyName}</span></>
          )}
          {districtName && (
             <><span className="text-slate-300">›</span> <span className="text-blue-500">{districtName}</span></>
          )}
        </div>

        {/* MAIN */}
        <main className="flex-1 flex flex-col items-center justify-center p-12 text-center overflow-y-auto">
          {provinceName ? (
            <>
              <div className="flex flex-col items-center gap-3">
                <span className="text-xs font-bold text-blue-400 tracking-widest uppercase">Provinsi</span>
                <h2 className="text-5xl font-extrabold text-[#1a202c]">{provinceName}</h2>
              </div>

              {regencyName && (
                <>
                  <svg className="w-5 h-5 text-slate-300 my-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path></svg>
                  <div className="flex flex-col items-center gap-3">
                    <span className="text-xs font-bold text-blue-400 tracking-widest uppercase">Kota / Kabupaten</span>
                    <h2 className="text-5xl font-extrabold text-[#1a202c]">{regencyName}</h2>
                  </div>
                </>
              )}

              {districtName && (
                <>
                  <svg className="w-5 h-5 text-slate-300 my-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path></svg>
                  <div className="flex flex-col items-center gap-3">
                    <span className="text-xs font-bold text-blue-400 tracking-widest uppercase">Kecamatan</span>
                    <h2 className="text-5xl font-extrabold text-[#1a202c]">{districtName}</h2>
                  </div>
                </>
              )}
            </>
          ) : (
            <div className="text-slate-400 flex flex-col items-center gap-4">
               <svg className="w-16 h-16 opacity-30" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
               <p>Silakan pilih Provinsi pada panel filter di samping.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}