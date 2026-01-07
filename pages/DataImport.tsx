
import React from 'react';

const DataImport: React.FC = () => {
  return (
    <div className="h-full overflow-y-auto p-4 md:p-8">
      <div className="max-w-4xl mx-auto w-full space-y-10 pb-12">
        <div className="bg-white dark:bg-surface-dark p-6 rounded-2xl border border-border-light dark:border-border-dark shadow-sm">
          <label className="block text-sm font-bold text-text-main dark:text-white mb-3 flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-[20px]">category</span>
            インポート対象在庫タイプ選択
          </label>
          <div className="relative max-w-lg">
            <select className="w-full h-11 pl-4 pr-10 bg-gray-50 dark:bg-gray-800 border border-border-light dark:border-border-dark rounded-xl focus:ring-2 focus:ring-primary/20 appearance-none font-bold text-sm">
              <option>端末 (Devices)</option>
              <option>オフィス用品</option>
              <option>周辺機器</option>
            </select>
            <span className="absolute right-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-gray-400">expand_more</span>
          </div>
          <p className="mt-3 text-xs text-text-secondary flex items-center gap-1.5"><span className="material-symbols-outlined text-[14px]">info</span>タイプに基づきテンプレートが切り替わります。</p>
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-2xl md:text-3xl font-black text-text-main dark:text-white tracking-tight">データインポート</h1>
            <p className="text-text-secondary">CSVまたはExcelファイルをアップロードして、在庫データの一括登録・更新を行います。</p>
          </div>
          <button className="flex items-center gap-2 bg-white dark:bg-surface-dark border border-border-light dark:border-border-dark px-4 py-2 rounded-lg text-sm font-bold hover:bg-gray-50 transition-colors shadow-sm whitespace-nowrap">
            <span className="material-symbols-outlined text-[20px]">download</span>
            テンプレートダウンロード
          </button>
        </div>

        {/* Stepper */}
        <div className="relative flex justify-between items-center max-w-2xl mx-auto py-4 px-2">
          <div className="absolute top-1/2 left-4 right-4 h-1 bg-gray-100 dark:bg-gray-800 -translate-y-[10px]" />
          <div className="absolute top-1/2 left-4 w-1/2 h-1 bg-primary -translate-y-[10px]" />
          {[
            { label: 'アップロード', active: true, done: true },
            { label: 'マッピング', active: true, done: false },
            { label: 'プレビュー', active: false, done: false },
          ].map((s, i) => (
            <div key={i} className="flex flex-col items-center gap-2 z-10">
              <div className={`size-8 rounded-full flex items-center justify-center font-bold text-sm ring-4 ring-background-light dark:ring-background-dark ${
                s.done ? 'bg-primary text-white' : s.active ? 'bg-primary text-white shadow-[0_0_0_4px_rgba(19,127,236,0.2)]' : 'bg-gray-200 text-gray-500'
              }`}>
                {s.done ? <span className="material-symbols-outlined text-[18px]">check</span> : i + 1}
              </div>
              <span className={`text-[10px] font-bold uppercase tracking-wider ${s.active ? 'text-primary' : 'text-gray-400'}`}>{s.label}</span>
            </div>
          ))}
        </div>

        <div className="space-y-6">
          <div className="bg-white dark:bg-surface-dark rounded-2xl border border-border-light dark:border-border-dark shadow-sm overflow-hidden transition-all">
            <div className="flex items-center justify-between px-6 py-4 bg-gray-50/50 dark:bg-gray-800/30 border-b border-border-light dark:border-border-dark">
              <div className="flex items-center gap-3">
                <div className="bg-green-100 text-green-600 size-8 rounded-full flex items-center justify-center">
                  <span className="material-symbols-outlined text-[20px]">check</span>
                </div>
                <h3 className="font-bold text-sm">ファイルアップロード完了</h3>
              </div>
              <button className="text-primary text-xs font-bold hover:underline">ファイルを変更</button>
            </div>
            <div className="p-6 flex items-center gap-4">
              <div className="size-12 rounded-xl bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-primary border border-primary/20">
                <span className="material-symbols-outlined text-[28px]">description</span>
              </div>
              <div>
                <p className="text-sm font-bold">inventory_q3_2023.csv</p>
                <p className="text-xs text-text-secondary">245 KB • たった今アップロードされました</p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-surface-dark rounded-2xl border border-border-light dark:border-border-dark shadow-sm flex flex-col">
            <div className="px-6 py-5 border-b border-border-light dark:border-border-dark flex justify-between items-center">
              <div>
                <h2 className="text-lg font-bold">2. 項目マッピング</h2>
                <p className="text-xs text-text-secondary mt-0.5">CSVファイルの列とシステムの項目を紐付けます。</p>
              </div>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" defaultChecked className="rounded border-gray-300 text-primary" />
                <span className="text-xs font-bold text-text-main dark:text-white">ヘッダー行をスキップ</span>
              </label>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-[1fr_40px_1fr] gap-4 px-6 py-3 bg-gray-50 dark:bg-gray-800/50 text-[10px] font-bold uppercase text-text-secondary tracking-wider">
              <div>ソース列 (CSV)</div>
              <div className="hidden md:block"></div>
              <div>システム項目</div>
            </div>
            <div className="divide-y divide-border-light dark:divide-border-dark">
              {[
                { col: 'A', name: 'シリアル番号', sample: 'SN-2023-8841', map: 'Serial Number', ok: true },
                { col: 'B', name: '機種モデル', sample: 'MacBook Pro 16"', map: 'Model Name', ok: true },
                { col: 'C', name: '購入日', sample: '2023/05/12', map: 'Purchase Date', ok: true },
                { col: 'D', name: '割り当てユーザー', sample: 'John Doe', map: '', ok: false },
              ].map((row, i) => (
                <div key={i} className={`grid grid-cols-1 md:grid-cols-[1fr_40px_1fr] items-center gap-4 px-6 py-4 transition-colors ${!row.ok ? 'bg-orange-50/50 dark:bg-orange-900/10 border-l-4 border-orange-400' : 'hover:bg-gray-50/50'}`}>
                  <div className="flex items-center gap-3">
                    <div className="size-8 rounded bg-gray-100 dark:bg-gray-800 flex items-center justify-center font-bold text-xs text-text-secondary">{row.col}</div>
                    <div>
                      <p className="text-sm font-bold">{row.name}</p>
                      <p className="text-[10px] text-text-secondary">例: {row.sample}</p>
                    </div>
                  </div>
                  <div className="hidden md:flex justify-center text-gray-300"><span className="material-symbols-outlined">arrow_forward</span></div>
                  <div className="flex items-center gap-3">
                    <div className="relative flex-1">
                       <select className={`w-full h-10 pl-3 pr-8 rounded-lg bg-white dark:bg-surface-dark border text-sm font-medium ${row.ok ? 'border-border-light' : 'border-orange-300'}`}>
                         <option>{row.map || '項目を選択...'}</option>
                         <option>無視する</option>
                       </select>
                       <span className="absolute right-2 top-1/2 -translate-y-1/2 material-symbols-outlined text-gray-400 text-[20px]">expand_more</span>
                    </div>
                    {row.ok ? (
                      <span className="material-symbols-outlined text-emerald-500 filled text-[20px]">check_circle</span>
                    ) : (
                      <span className="material-symbols-outlined text-orange-500 filled text-[20px]">warning</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-border-light dark:border-border-dark">
           <button className="px-6 py-2 rounded-lg text-text-secondary font-bold text-sm hover:bg-gray-100">キャンセル</button>
           <div className="flex gap-3">
             <button className="px-6 py-2 rounded-lg border border-border-light bg-white dark:bg-surface-dark font-bold text-sm hover:bg-gray-50">戻る</button>
             <button className="px-8 py-2 rounded-lg bg-primary hover:bg-primary-hover text-white font-bold text-sm shadow-lg shadow-primary/20 flex items-center gap-2">
               確認してインポート
               <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
             </button>
           </div>
        </div>
      </div>
    </div>
  );
};

export default DataImport;
