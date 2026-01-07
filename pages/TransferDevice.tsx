
import React from 'react';

const TransferDevice: React.FC = () => {
  return (
    <div className="h-full overflow-y-auto p-4 md:p-8">
      <div className="max-w-4xl mx-auto w-full space-y-8 pb-12">
        <div className="flex items-center gap-2 text-sm text-text-secondary">
          <a href="#" className="hover:text-primary transition-colors">Home</a>
          <span>/</span>
          <a href="#" className="hover:text-primary transition-colors">Inventory</a>
          <span>/</span>
          <span className="text-text-main dark:text-white font-medium">Transfer Device</span>
        </div>

        <div>
          <h1 className="text-2xl md:text-3xl font-black text-text-main dark:text-white tracking-tight">端末移動登録</h1>
          <p className="text-text-secondary mt-1">端末の移動元と移動先を選択し、在庫の移動を記録します。</p>
        </div>

        <div className="space-y-6">
          {/* Step 1 */}
          <div className="bg-white dark:bg-surface-dark p-6 rounded-2xl border border-border-light dark:border-border-dark shadow-sm space-y-6">
            <h2 className="text-lg font-bold flex items-center gap-2">
              <span className="flex items-center justify-center size-6 rounded-full bg-primary text-white text-[10px]">1</span>
              移動経路の選択
            </h2>
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="flex-1 w-full space-y-2">
                <label className="text-xs font-bold text-text-secondary uppercase">移動元 (Source)</label>
                <div className="relative">
                  <select className="w-full h-12 pl-4 pr-10 bg-gray-50 dark:bg-gray-800 border-border-light rounded-xl font-bold text-sm appearance-none">
                    <option>選択してください</option>
                    <option>🏢 自社 (本社倉庫)</option>
                  </select>
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-gray-400">expand_more</span>
                </div>
              </div>
              <div className="rotate-90 md:rotate-0 text-primary/30">
                <span className="material-symbols-outlined text-4xl">arrow_circle_right</span>
              </div>
              <div className="flex-1 w-full space-y-2">
                <label className="text-xs font-bold text-text-secondary uppercase">移動先 (Destination)</label>
                <div className="relative">
                  <select className="w-full h-12 pl-4 pr-10 bg-gray-50 dark:bg-gray-800 border-border-light rounded-xl font-bold text-sm appearance-none">
                    <option>選択してください</option>
                    <option>👤 スタッフ (貸与)</option>
                  </select>
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-gray-400">expand_more</span>
                </div>
              </div>
            </div>
            <div className="pt-6 border-t border-dashed border-border-light dark:border-border-dark grid grid-cols-1 md:grid-cols-2">
              <div className="space-y-2">
                <label className="text-xs font-bold text-text-secondary uppercase">担当スタッフ名 (移動先)</label>
                <div className="relative">
                   <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-gray-400 text-[20px]">person_search</span>
                   <input className="w-full h-11 pl-10 pr-3 border border-border-light dark:border-border-dark rounded-xl bg-white dark:bg-surface-dark text-sm" placeholder="名前を検索..." />
                </div>
                <p className="text-[10px] text-text-secondary">* 移動先がスタッフの場合のみ入力してください</p>
              </div>
            </div>
          </div>

          {/* Step 2 */}
          <div className="bg-white dark:bg-surface-dark p-6 rounded-2xl border border-border-light dark:border-border-dark shadow-sm space-y-6">
            <h2 className="text-lg font-bold flex items-center gap-2">
              <span className="flex items-center justify-center size-6 rounded-full bg-primary text-white text-[10px]">2</span>
              端末の選択
            </h2>
            <div className="flex gap-3">
              <div className="flex-1 relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-gray-400 text-[20px]">qr_code_scanner</span>
                <input className="w-full h-12 pl-10 pr-3 border border-border-light dark:border-border-dark rounded-xl bg-gray-50 dark:bg-gray-800 text-sm font-mono" placeholder="シリアル番号 / 端末IDを入力またはスキャン" />
              </div>
              <button className="bg-primary hover:bg-primary-hover text-white px-6 rounded-xl font-bold transition-all flex items-center gap-2">
                <span className="material-symbols-outlined text-[20px]">add</span>
                追加
              </button>
            </div>
            <div className="border border-border-light dark:border-border-dark rounded-xl overflow-hidden">
               <table className="w-full text-left text-sm">
                 <thead className="bg-gray-50 dark:bg-gray-800/50 border-b border-border-light text-xs text-text-secondary font-bold">
                   <tr>
                     <th className="p-4">シリアル番号</th>
                     <th className="p-4">モデル名</th>
                     <th className="p-4">状態</th>
                     <th className="p-4 text-right">操作</th>
                   </tr>
                 </thead>
                 <tbody className="divide-y divide-border-light dark:divide-border-dark">
                   {[
                     { sn: 'SN-2023-X991', model: 'iPhone 13 Pro', st: '良品', c: 'emerald' },
                     { sn: 'SN-2023-A442', model: 'Pixel 7', st: '点検中', c: 'amber' },
                   ].map(item => (
                     <tr key={item.sn} className="hover:bg-gray-50/50 transition-colors">
                       <td className="p-4 font-mono">{item.sn}</td>
                       <td className="p-4 font-medium">{item.model}</td>
                       <td className="p-4">
                         <span className={`bg-${item.c}-50 text-${item.c}-700 px-2 py-0.5 rounded text-[10px] font-bold border border-${item.c}-100 dark:bg-opacity-10`}>{item.st}</span>
                       </td>
                       <td className="p-4 text-right"><button className="text-gray-400 hover:text-red-500"><span className="material-symbols-outlined text-[18px]">delete</span></button></td>
                     </tr>
                   ))}
                 </tbody>
               </table>
            </div>
          </div>

          {/* Step 3 */}
          <div className="bg-white dark:bg-surface-dark p-6 rounded-2xl border border-border-light dark:border-border-dark shadow-sm space-y-6">
            <h2 className="text-lg font-bold flex items-center gap-2">
              <span className="flex items-center justify-center size-6 rounded-full bg-primary text-white text-[10px]">3</span>
              移動詳細
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <div className="space-y-2">
                 <label className="text-xs font-bold text-text-secondary uppercase">移動日 (Date)</label>
                 <input type="date" defaultValue="2023-10-27" className="w-full h-11 border-border-light rounded-xl bg-gray-50 dark:bg-gray-800 text-sm px-4" />
               </div>
               <div className="space-y-2">
                 <label className="text-xs font-bold text-text-secondary uppercase">移動理由 (Reason)</label>
                 <select className="w-full h-11 border-border-light rounded-xl bg-gray-50 dark:bg-gray-800 text-sm px-4 appearance-none font-medium">
                   <option>新規貸与 (Assignment)</option>
                   <option>返却</option>
                 </select>
               </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-text-secondary uppercase">担当者 (Person in Charge)</label>
              <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-xl border border-border-light dark:border-border-dark max-w-sm">
                <div className="size-8 rounded-full bg-cover bg-center" style={{ backgroundImage: "url('https://picsum.photos/100/100?random=1')" }} />
                <span className="text-sm font-bold">山田 太郎 (You)</span>
              </div>
            </div>
            <div className="space-y-2">
               <label className="text-xs font-bold text-text-secondary uppercase">備考 (Notes)</label>
               <textarea className="w-full border-border-light rounded-xl bg-gray-50 dark:bg-gray-800 text-sm p-4 h-24 focus:ring-primary/20" placeholder="特記事項があれば入力してください..." />
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end gap-4 pt-4">
           <button className="px-6 py-2 rounded-lg text-text-secondary font-bold text-sm hover:bg-gray-100">キャンセル</button>
           <button className="px-8 py-3 rounded-lg bg-primary hover:bg-primary-hover text-white font-bold text-sm shadow-xl shadow-primary/30 flex items-center gap-2">
             <span className="material-symbols-outlined text-[20px]">save</span>
             移動を確定する
           </button>
        </div>
      </div>
    </div>
  );
};

export default TransferDevice;
