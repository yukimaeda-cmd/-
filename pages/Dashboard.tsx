
import React from 'react';

const Dashboard: React.FC = () => {
  return (
    <div className="h-full overflow-y-auto p-4 md:p-8">
      <div className="max-w-[1200px] mx-auto space-y-8 pb-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-3xl font-black tracking-tight text-text-main dark:text-white">管理者ダッシュボード</h1>
            <p className="text-text-secondary">システム全体の概要と重要なアラートを確認します</p>
          </div>
          <div className="text-sm text-text-secondary">最終更新: 2024/05/22 14:30 <button className="ml-2 text-primary hover:underline">更新</button></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: '登録ユーザー総数', val: '1,248', change: '+12%', color: 'blue', icon: 'group' },
            { label: 'アクティブ在庫タイプ', val: '34', change: '±0%', color: 'purple', icon: 'category' },
            { label: '在庫不足アラート', val: '5', change: '要対応', color: 'amber', icon: 'warning' },
            { label: 'インポートエラー', val: '2', change: '過去24時間', color: 'red', icon: 'error' },
          ].map((stat, i) => (
            <div key={i} className="bg-white dark:bg-surface-dark p-5 rounded-xl border border-border-light dark:border-border-dark shadow-sm relative overflow-hidden group hover:border-primary transition-colors">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-bold text-text-secondary dark:text-gray-400">{stat.label}</span>
                <span className={`material-symbols-outlined text-${stat.color}-500 bg-${stat.color}-50 p-2 rounded-lg text-[22px] dark:bg-opacity-10`}>{stat.icon}</span>
              </div>
              <div className="text-3xl font-black text-text-main dark:text-white mb-2">{stat.val}</div>
              <div className="flex items-center gap-1.5">
                <span className={`text-xs font-bold ${stat.color === 'red' ? 'text-red-500' : 'text-emerald-500'}`}>{stat.change}</span>
                <span className="text-[10px] text-text-secondary uppercase">Last Month</span>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-lg font-bold">クイックアクション</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { label: '新規ユーザー追加', icon: 'person_add' },
                { label: 'データインポート', icon: 'upload_file' },
                { label: '在庫タイプ設定', icon: 'settings_suggest' },
              ].map(action => (
                <button key={action.label} className="flex flex-col items-center justify-center gap-3 p-6 rounded-2xl bg-white dark:bg-surface-dark border border-border-light dark:border-border-dark hover:border-primary hover:shadow-lg transition-all group">
                   <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                     <span className="material-symbols-outlined text-2xl">{action.icon}</span>
                   </div>
                   <span className="text-sm font-bold text-text-main dark:text-white">{action.label}</span>
                </button>
              ))}
            </div>
            
            <div className="bg-white dark:bg-surface-dark border border-border-light dark:border-border-dark rounded-2xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-bold">在庫状況推移</h2>
                <select className="text-xs font-bold bg-transparent border-none focus:ring-0 cursor-pointer text-text-secondary">
                  <option>過去30日間</option>
                  <option>過去7日間</option>
                </select>
              </div>
              <div className="h-64 flex items-end justify-between gap-2 px-4">
                {[40, 60, 45, 80, 70, 95, 85].map((h, i) => (
                  <div key={i} className="flex-1 bg-primary/20 rounded-t hover:bg-primary transition-colors relative group" style={{ height: `${h}%` }}>
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">在庫数: {h * 3}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="text-lg font-bold flex items-center justify-between">在庫不足アイテム <button className="text-xs text-primary hover:underline">すべて見る</button></h2>
            <div className="bg-white dark:bg-surface-dark border border-border-light dark:border-border-dark rounded-2xl overflow-hidden divide-y divide-border-light dark:divide-border-dark shadow-sm">
              {[
                { name: 'USB-C ケーブル 1m', icon: 'cable', rem: 2, limit: 10 },
                { name: 'Magic Mouse', icon: 'mouse', rem: 4, limit: 8 },
                { name: 'Wireless Keyboard JP', icon: 'keyboard', rem: 5, limit: 5 },
              ].map(item => (
                <div key={item.name} className="p-4 flex items-center gap-3 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                  <div className="size-10 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center shrink-0 text-slate-400">
                    <span className="material-symbols-outlined text-[20px]">{item.icon}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold truncate">{item.name}</p>
                    <p className="text-xs text-text-secondary">残り: <span className="text-red-500 font-bold">{item.rem}</span> / 閾値: {item.limit}</p>
                  </div>
                  <button className="text-primary p-2 hover:bg-primary/10 rounded-full transition-colors"><span className="material-symbols-outlined text-[20px]">add_shopping_cart</span></button>
                </div>
              ))}
            </div>

            <h2 className="text-lg font-bold pt-4">最近のアクティビティ</h2>
            <div className="bg-white dark:bg-surface-dark border border-border-light dark:border-border-dark rounded-2xl p-5 shadow-sm">
               <div className="space-y-6">
                  {[
                    { title: 'CSVインポートエラー', desc: '2件のレコードが不整合のためスキップされました。', time: '10分前', color: 'red' },
                    { title: '新規端末登録', desc: '佐藤 健さんが新しいデバイスを登録しました。', time: '2時間前', color: 'emerald' },
                    { title: 'ユーザー情報更新', desc: '田中 美咲さんの部署情報が更新されました。', time: '昨日 18:30', color: 'slate' },
                  ].map((act, idx) => (
                    <div key={idx} className="flex gap-4 relative">
                      {idx !== 2 && <div className="absolute left-[5px] top-4 bottom-[-24px] w-0.5 bg-gray-200 dark:bg-gray-700" />}
                      <div className={`size-3 rounded-full mt-1.5 ring-4 ring-white dark:ring-surface-dark shrink-0 z-10 ${
                        act.color === 'red' ? 'bg-red-500' : act.color === 'emerald' ? 'bg-emerald-500' : 'bg-slate-300'
                      }`} />
                      <div className="min-w-0">
                        <p className="text-sm font-bold">{act.title}</p>
                        <p className="text-xs text-text-secondary mt-0.5 leading-relaxed">{act.desc}</p>
                        <p className="text-[10px] text-text-secondary mt-1">{act.time}</p>
                      </div>
                    </div>
                  ))}
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
