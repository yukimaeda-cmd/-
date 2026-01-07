
import React, { useState } from 'react';
import { InventoryItem } from '../types';

const INITIAL_ITEMS: InventoryItem[] = [
  { id: '1', model: 'iPhone 14 Pro', serial: 'H738-9921-XK', status: 'In Use', location: '佐藤 健', osVer: 'iOS 17.2', type: 'Device', image: 'https://picsum.photos/100/100?random=11' },
  { id: '2', model: 'Pixel 7', serial: 'GP-2291-002', status: 'Stock', location: 'アレックス (倉庫)', osVer: 'Android 14', type: 'Device', image: 'https://picsum.photos/100/100?random=12' },
  { id: '3', model: 'MacBook Air M2', serial: 'C02-X99-L21', status: 'In Use', location: '田中 美咲', osVer: 'macOS Sonoma', type: 'Device', image: 'https://picsum.photos/100/100?random=13' },
  { id: '4', model: 'iPad Pro 11"', serial: 'DMP-Q41-J99', status: 'Spare', location: '本社ITキャビネット', osVer: 'iPadOS 17', type: 'Device', image: 'https://picsum.photos/100/100?random=14' },
  { id: '5', model: 'iPhone 13', serial: 'F44-L12-990', status: 'Maintenance', location: '自社 (Agent)', osVer: 'iOS 16.5', type: 'Device', image: 'https://picsum.photos/100/100?random=15' },
];

const InventoryList: React.FC = () => {
  return (
    <div className="h-full flex flex-col p-4 md:p-8">
      <div className="max-w-7xl mx-auto w-full flex flex-col h-full gap-6">
        {/* Header Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 shrink-0">
          {[
            { label: '自社 (Agent)', val: '124', color: 'primary' },
            { label: 'アレックス (倉庫)', val: '45', color: 'indigo' },
            { label: '各スタッフ配布中', val: '88', color: 'emerald' },
            { label: '予備分', val: '12', color: 'amber' },
          ].map((stat, i) => (
            <div key={i} className="bg-white dark:bg-surface-dark p-4 rounded-xl border border-border-light dark:border-border-dark shadow-sm">
              <div className="flex items-center justify-between text-text-secondary text-xs font-bold uppercase tracking-wider mb-2">
                {stat.label}
                <span className={`material-symbols-outlined text-${stat.color}-500 text-[18px]`}>
                  {i === 0 ? 'business' : i === 1 ? 'warehouse' : i === 2 ? 'badge' : 'inventory'}
                </span>
              </div>
              <div className="text-2xl font-bold text-text-main dark:text-white">{stat.val} <span className="text-xs font-normal">台</span></div>
            </div>
          ))}
        </div>

        {/* Action Bar */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
           <div>
             <h1 className="text-2xl md:text-3xl font-black tracking-tight text-text-main dark:text-white">在庫一覧</h1>
             <p className="text-text-secondary text-sm">全端末の在庫状況と所在を一元管理します</p>
           </div>
           <div className="flex gap-2">
             <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border-light bg-white dark:bg-surface-dark dark:border-border-dark text-sm font-bold hover:bg-gray-50 transition-colors">
               <span className="material-symbols-outlined text-[20px]">download</span>
               <span>CSV出力</span>
             </button>
             <button className="flex items-center gap-2 px-6 py-2 rounded-lg bg-primary hover:bg-primary-hover text-white text-sm font-bold shadow-md transition-all">
               <span className="material-symbols-outlined text-[20px]">add</span>
               <span>端末登録</span>
             </button>
           </div>
        </div>

        {/* Main List */}
        <div className="bg-surface-light dark:bg-surface-dark rounded-xl border border-border-light dark:border-border-dark shadow-sm flex-1 flex flex-col overflow-hidden">
          <div className="border-b border-border-light dark:border-border-dark px-4 flex gap-6 overflow-x-auto no-scrollbar">
            {['すべて', '自社', 'アレックス', '各スタッフ', '予備分'].map((tab, idx) => (
              <button key={tab} className={`py-4 text-sm font-bold relative ${idx === 0 ? 'text-primary' : 'text-text-secondary dark:text-gray-400'}`}>
                {tab}
                {idx === 0 && <span className="absolute bottom-0 left-0 right-0 h-1 bg-primary rounded-t-full" />}
              </button>
            ))}
          </div>
          <div className="p-4 bg-gray-50/50 dark:bg-gray-900/10 flex gap-3">
             <div className="flex-1 relative">
               <span className="absolute inset-y-0 left-0 pl-3 flex items-center material-symbols-outlined text-text-secondary">search</span>
               <input className="w-full pl-10 pr-3 py-2 border-none rounded-lg bg-white dark:bg-surface-dark ring-1 ring-border-light dark:ring-border-dark text-sm" placeholder="シリアル番号、モデル名で検索..." />
             </div>
             <button className="px-3 border border-border-light dark:border-border-dark rounded-lg bg-white dark:bg-surface-dark hover:bg-gray-50 transition-colors"><span className="material-symbols-outlined">filter_list</span></button>
          </div>
          <div className="overflow-x-auto flex-1 custom-scrollbar">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50/50 dark:bg-gray-800/30 border-b border-border-light dark:border-border-dark text-xs text-text-secondary font-bold uppercase tracking-wider">
                  <th className="p-4 w-12 text-center"><input type="checkbox" className="rounded" /></th>
                  <th className="p-4">端末情報 (モデル/シリアル)</th>
                  <th className="p-4">ステータス</th>
                  <th className="p-4">保管場所 / 担当者</th>
                  <th className="p-4">OS VER</th>
                  <th className="p-4 text-right">操作</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-light dark:divide-border-dark">
                {INITIAL_ITEMS.map((item) => (
                  <tr key={item.id} className="hover:bg-blue-50/10 transition-colors group">
                    <td className="p-4 text-center"><input type="checkbox" className="rounded" /></td>
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="size-10 rounded-lg bg-gray-100 dark:bg-gray-800 overflow-hidden shrink-0 border border-border-light dark:border-border-dark">
                          <img src={item.image} className="size-full object-cover" />
                        </div>
                        <div className="flex flex-col">
                          <span className="text-sm font-bold text-text-main dark:text-white">{item.model}</span>
                          <span className="text-[10px] font-mono text-text-secondary uppercase">SN: {item.serial}</span>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                       <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                         item.status === 'In Use' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
                         item.status === 'Stock' ? 'bg-gray-100 text-gray-700 border-gray-200' :
                         item.status === 'Spare' ? 'bg-amber-50 text-amber-700 border-amber-100' :
                         'bg-red-50 text-red-700 border-red-100'
                       } dark:bg-opacity-10 uppercase`}>
                         <span className={`size-1.5 rounded-full ${
                           item.status === 'In Use' ? 'bg-emerald-500' :
                           item.status === 'Stock' ? 'bg-gray-400' :
                           item.status === 'Spare' ? 'bg-amber-500' : 'bg-red-500'
                         }`} />
                         {item.status === 'In Use' ? '稼働中' : item.status === 'Stock' ? '在庫' : item.status === 'Spare' ? '予備' : '修理中'}
                       </span>
                    </td>
                    <td className="p-4">
                       <div className="flex flex-col">
                         <span className="text-sm font-medium text-text-main dark:text-white">{item.location}</span>
                         <span className="text-xs text-text-secondary">部署: 本社</span>
                       </div>
                    </td>
                    <td className="p-4 text-xs text-text-secondary">{item.osVer}</td>
                    <td className="p-4 text-right">
                       <button className="text-gray-400 hover:text-text-main transition-colors"><span className="material-symbols-outlined">more_vert</span></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="p-4 bg-gray-50/50 dark:bg-gray-800/10 border-t border-border-light dark:border-border-dark flex items-center justify-between">
             <span className="text-sm text-text-secondary">1 - 5 件を表示中 (全 269 台)</span>
             <div className="flex gap-1 items-center">
                <button className="p-2 disabled:opacity-30" disabled><span className="material-symbols-outlined">chevron_left</span></button>
                <button className="size-8 rounded bg-primary text-white text-sm font-bold">1</button>
                <button className="size-8 rounded hover:bg-white text-sm font-medium">2</button>
                <button className="size-8 rounded hover:bg-white text-sm font-medium">3</button>
                <span className="px-1">...</span>
                <button className="size-8 rounded hover:bg-white text-sm font-medium">27</button>
                <button className="p-2"><span className="material-symbols-outlined">chevron_right</span></button>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InventoryList;
