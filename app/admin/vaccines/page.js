import { createClient } from "@/lib/supabase/server";
import { Badge } from "@/components/ui/Badge";
import VaccineActions from "@/components/vaccines/VaccineActions";
import QuickStockButton from "@/components/vaccines/QuickStockButton";
import VaccineAdminHeader from "@/components/vaccines/VaccineAdminHeader";

export default async function VaccinesPage() {
  const supabase = await createClient();
  
  // Fetch active and archived separately for a clean 3-tier layout
  const { data: activeVac } = await supabase.from('vaccines').select('*').eq('is_active', true).eq('is_deleted', false).order('name');
  const { data: archVac } = await supabase.from('vaccines').select('*').eq('is_active', false).eq('is_deleted', false).order('name');

  return (
    <div className="w-full pb-40 pt-20 lg:pt-8 px-6 lg:px-16">
      <VaccineAdminHeader />

      {!activeVac || activeVac.length === 0 ? (
        <QuickStockButton />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-16">
          {activeVac.map((vac) => {
            const isAvailable = vac.is_available !== false;

            return (
              <div key={vac.vaccine_id} className="card bg-card p-6 shadow-sm border border-theme-border flex flex-col justify-between h-full min-h-[300px] hover:border-primary-light transition-all">
                <div className="flex justify-between items-start mb-4">
                    <div className="w-10 h-10 bg-primary-light text-primary rounded-xl flex items-center justify-center text-xl shrink-0 font-bold">💉</div>
                    <div className="ml-auto">
                        <Badge variant={isAvailable ? 'active' : 'inactive'} className="text-[10px] font-extrabold px-3 py-1 uppercase tracking-wider">
                          {isAvailable ? 'Available' : 'Out Of Stock'}
                        </Badge>
                    </div>
                </div>
                
                <div className="flex-1">
                    <div className="mb-3 text-wrap break-words">
                      {(() => {
                        const parts = vac.name.match(/^([^(]+)(?:\(([^)]+)\))?$/);
                        const mainName = parts ? parts[1].trim() : vac.name;
                        const subName = parts && parts[2] ? parts[2].trim() : null;
                        
                        return (
                          <>
                            <h3 className="text-lg font-extrabold leading-tight text-text-main line-clamp-2" title={vac.name}>
                              {mainName}
                            </h3>
                            {subName && (
                              <p className="text-[10px] font-bold text-text-muted leading-tight mt-0.5 tracking-tight uppercase">
                                ({subName})
                              </p>
                            )}
                          </>
                        );
                      })()}
                    </div>
                    <div className="inline-flex items-center gap-1.5 p-1 px-2.5 bg-surface rounded-md text-[11px] font-bold text-gray-600 mb-4 border border-theme-border">
                      Booster: <span className="text-primary">{vac.interval_days} Days</span>
                    </div>
                    <p className="text-xs text-secondary leading-relaxed line-clamp-3 h-12 mb-4 italic">
                      {vac.description || 'Core clinical vaccination for preventive care.'}
                    </p>
                </div>
                
                <VaccineActions id={vac.vaccine_id} isAvailable={isAvailable} isActive={true} fullData={vac} />
              </div>
            );
          })}
        </div>
      )}

      {/* STAGE 2: ARCHIVED VACCINES (Safety Zone) */}
      {archVac?.length > 0 && (
        <div className="space-y-6 pt-12 border-t-2 border-dashed border-theme-border opacity-80 grayscale-[0.3]">
            <div className="flex items-center justify-between px-2">
                <div className="flex items-center gap-3 border-l-4 border-gray-300 pl-4">
                    <h2 className="text-xl font-extrabold text-text-muted tracking-tight">🗄️ Archived Medicines / Types <Badge variant="inactive" className="px-2 text-[10px] ml-2">{archVac.length}</Badge></h2>
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {archVac.map((vac) => (
                    <div key={vac.vaccine_id} className="card bg-surface/50 p-6 border border-theme-border flex flex-col justify-between h-full min-h-[160px] rounded-2xl hover:bg-surface transition-all">
                        <div>
                            <h4 className="font-extrabold text-gray-600 text-sm line-clamp-2">{vac.name}</h4>
                            <p className="text-[10px] text-text-muted font-bold uppercase tracking-wider mt-1 italic">Type: {vac.interval_days} Days Booster</p>
                        </div>
                        <VaccineActions id={vac.vaccine_id} isAvailable={vac.is_available} isActive={false} fullData={vac} />
                    </div>
                ))}
            </div>
        </div>
      )}
    </div>
  );
}
