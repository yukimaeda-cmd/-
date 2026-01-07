
import React, { useState } from 'react';
import { User, Permission } from '../types';

const INITIAL_USERS: User[] = [
  { id: '1', name: '佐藤 新太', email: 'arata.sato@gmail.com', role: 'User', status: 'Active', initials: '新' },
  { id: '2', name: '田中 太郎', email: 'taro.tanaka@example.com', role: 'Admin', status: 'Active', avatar: 'https://picsum.photos/100/100?random=2' },
  { id: '3', name: '鈴木 花子', email: 'hanako.s@example.com', role: 'User', status: 'Active', avatar: 'https://picsum.photos/100/100?random=3' },
  { id: '4', name: '佐藤 次郎', email: 'jiro.sato@example.com', role: 'User', status: 'Inactive', avatar: 'https://picsum.photos/100/100?random=4' },
  { id: '5', name: '高橋 美咲', email: 'misaki.t@example.com', role: 'Admin', status: 'Active', avatar: 'https://picsum.photos/100/100?random=5' },
];

const UserManagement: React.FC = () => {
  const [users] = useState<User>(INITIAL_USERS);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [isPanelOpen, setIsPanelOpen] = useState(false);

  const openEdit = (user: User) => {
    setSelectedUser(user);
    setIsPanelOpen(true);
  };

  return (
    <div className="h-full flex flex-col p-4 md:p-8">
      <div className="max-w-7xl mx-auto w-full space-y-6 flex-1 flex flex-col">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-text-main dark:text-white">ユーザー管理</h1>
            <p className="text-text-secondary dark:text-text-secondary-dark text-sm mt-1">システムユーザーのアクセス権限と役割を管理します</p>
          </div>
          <button className="bg-primary hover:bg-primary-hover text-white px-5 py-2.5 rounded-lg shadow-sm transition-all flex items-center justify-center gap-2">
            <span className="material-symbols-outlined text-[20px]">add</span>
            <span className="font-semibold text-sm">新規ユーザー追加</span>
          </button>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between bg-surface-light dark:bg-surface-dark p-4 rounded-xl border border-border-light dark:border-border-dark shadow-sm">
          <div className="w-full lg:max-w-md relative group">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center material-symbols-outlined text-text-secondary group-focus-within:text-primary transition-colors">search</span>
            <input 
              className="w-full pl-10 pr-3 py-2 border-none rounded-lg bg-background-light dark:bg-background-dark text-sm focus:ring-2 focus:ring-primary/50" 
              placeholder="名前、メールアドレスで検索..." 
            />
          </div>
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar w-full lg:w-auto">
            <button className="whitespace-nowrap px-4 py-1.5 rounded-full text-sm font-medium bg-primary text-white">すべて</button>
            <button className="whitespace-nowrap px-4 py-1.5 rounded-full text-sm font-medium text-text-secondary dark:text-text-secondary-dark bg-background-light dark:bg-background-dark">管理者</button>
            <button className="whitespace-nowrap px-4 py-1.5 rounded-full text-sm font-medium text-text-secondary dark:text-text-secondary-dark bg-background-light dark:bg-background-dark">一般ユーザー</button>
          </div>
        </div>

        {/* Table Container */}
        <div className="bg-surface-light dark:bg-surface-dark rounded-xl border border-border-light dark:border-border-dark shadow-sm overflow-hidden flex flex-col flex-1">
          <div className="overflow-x-auto flex-1 custom-scrollbar">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-border-light dark:border-border-dark bg-gray-50/50 dark:bg-gray-800/30">
                  <th className="py-4 px-6 text-xs font-semibold uppercase text-text-secondary min-w-[200px]">ユーザー名</th>
                  <th className="py-4 px-6 text-xs font-semibold uppercase text-text-secondary min-w-[200px] hidden md:table-cell">メールアドレス</th>
                  <th className="py-4 px-6 text-xs font-semibold uppercase text-text-secondary w-[140px]">役割</th>
                  <th className="py-4 px-6 text-xs font-semibold uppercase text-text-secondary min-w-[220px]">アクセス権限</th>
                  <th className="py-4 px-6 text-xs font-semibold uppercase text-text-secondary w-[100px]">ステータス</th>
                  <th className="py-4 px-6 text-xs font-semibold uppercase text-text-secondary text-right w-[100px]">操作</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-light dark:divide-border-dark">
                {INITIAL_USERS.map((user) => (
                  <tr key={user.id} className="group hover:bg-blue-50/20 dark:hover:bg-blue-900/5 transition-colors">
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        {user.avatar ? (
                          <div className="size-10 rounded-full bg-cover bg-center shadow-inner" style={{ backgroundImage: `url(${user.avatar})` }} />
                        ) : (
                          <div className="size-10 rounded-full bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center text-orange-600 dark:text-orange-400 font-bold text-lg">{user.initials}</div>
                        )}
                        <div>
                          <p className="text-sm font-semibold text-text-main dark:text-white flex items-center gap-1.5">
                            {user.name}
                            {user.id === '1' && <span className="bg-blue-100 text-blue-800 text-[10px] px-1.5 py-0.5 rounded font-bold uppercase dark:bg-blue-900/40 dark:text-blue-300">New</span>}
                          </p>
                          <p className="text-xs text-text-secondary md:hidden">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-sm text-text-secondary dark:text-text-secondary-dark hidden md:table-cell">
                      <div className="flex items-center gap-1.5">
                        <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuA3-EeOJwsLOQD8R7zPjnVEI5H9HpIxq338qB2OQkE57bNYJBU9zKQ3behAtr63lBEXkRjF5I_WL11sMhJ3TILXPuoNN4f_WEiusxDjm3R8e7N74hFuWRzcpqQXKJCYLsb0wIbaSu3nxpO4QE251ndpUlFEFdEe2xlVFiNIChnjWTI0V9p3VWZJzENZa-nEdP_vDuYMJ0B0atcjPj3KOt9B0WkVdNzt3M1qHqtiLvfoHXTJL6poisA5T0Dsg354i4Wn57KSs6YY2WM" className="size-3.5 opacity-60" />
                        {user.email}
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                        user.role === 'Admin' ? 'bg-purple-100 text-purple-800 border-purple-200' : 'bg-blue-100 text-blue-800 border-blue-200'
                      } dark:bg-opacity-20`}>
                        {user.role === 'Admin' ? '管理者' : '一般ユーザー'}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      {user.role === 'Admin' ? (
                        <div className="flex items-center gap-1.5 text-sm text-text-secondary dark:text-text-secondary-dark">
                          <span className="material-symbols-outlined text-[18px]">verified_user</span>
                          <span>全権限</span>
                        </div>
                      ) : (
                        <div className="flex flex-wrap gap-1.5">
                          {['文房具', 'PC機器'].map(tag => (
                            <span key={tag} className="text-[10px] font-medium bg-background-light dark:bg-gray-800 px-1.5 py-0.5 rounded border border-border-light dark:border-border-dark">{tag}</span>
                          ))}
                        </div>
                      )}
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2">
                        <div className={`size-2 rounded-full ${user.status === 'Active' ? 'bg-emerald-500' : 'bg-gray-400'}`} />
                        <span className="text-sm">{user.status === 'Active' ? '有効' : '無効'}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-right">
                      <div className="flex items-center justify-end gap-2 xl:opacity-0 xl:group-hover:opacity-100 transition-opacity">
                        <button onClick={() => openEdit(user)} className="p-1.5 rounded-md text-primary bg-blue-50 dark:bg-blue-900/20 hover:bg-blue-100 transition-colors">
                          <span className="material-symbols-outlined text-[20px]">edit</span>
                        </button>
                        <button className="p-1.5 rounded-md text-text-secondary hover:text-red-500 hover:bg-red-50 transition-colors">
                          <span className="material-symbols-outlined text-[20px]">delete</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="px-6 py-4 border-t border-border-light dark:border-border-dark flex items-center justify-between bg-gray-50/50 dark:bg-gray-800/10">
            <p className="text-sm text-text-secondary dark:text-text-secondary-dark">全 24 件中 <span className="font-bold text-text-main dark:text-white">1-5</span> 件を表示</p>
            <div className="flex gap-2">
              <button disabled className="p-1.5 border border-border-light dark:border-border-dark rounded disabled:opacity-50"><span className="material-symbols-outlined">chevron_left</span></button>
              <button className="p-1.5 border border-border-light dark:border-border-dark rounded hover:bg-white transition-colors"><span className="material-symbols-outlined">chevron_right</span></button>
            </div>
          </div>
        </div>
      </div>

      {/* Slide-over Panel */}
      <div className={`fixed inset-0 z-50 overflow-hidden ${isPanelOpen ? 'visible' : 'invisible pointer-events-none'}`}>
        <div className={`absolute inset-0 bg-gray-900/50 backdrop-blur-[2px] transition-opacity duration-300 ${isPanelOpen ? 'opacity-100' : 'opacity-0'}`} onClick={() => setIsPanelOpen(false)} />
        <div className={`absolute inset-y-0 right-0 max-w-2xl w-full transition-transform duration-300 transform ${isPanelOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="h-full flex flex-col bg-surface-light dark:bg-surface-dark shadow-2xl">
            <div className="px-6 py-6 border-b border-border-light dark:border-border-dark flex items-center justify-between">
              <h2 className="text-xl font-bold text-text-main dark:text-white">ユーザー詳細設定</h2>
              <button onClick={() => setIsPanelOpen(false)} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6 space-y-8">
              {selectedUser && (
                <div className="flex items-start gap-4 p-5 rounded-2xl bg-background-light dark:bg-background-dark border border-border-light dark:border-border-dark">
                  {selectedUser.avatar ? (
                    <div className="size-14 rounded-full bg-cover bg-center" style={{ backgroundImage: `url(${selectedUser.avatar})` }} />
                  ) : (
                    <div className="size-14 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center text-2xl font-bold">{selectedUser.initials}</div>
                  )}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-xl font-bold text-text-main dark:text-white truncate">{selectedUser.name}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBzrXwxt-bePTzPt4KVCNsJQ_7y99B6m1411fath4xkn8u6JOh7G2EGnJgDMQd6sDNF-rUF4vX68ROqFQOxt3ViMNOeg3N-zlbDTv2A4sRSS39pYYupcHVL5nDntpLKjc0hMCPMXTQ6GUOplg1PKXNOL0bZ5CcNPwWX3TkVI-5zB7tFhJDaM3_ZCD-emMibkf2Fpe_7ju4Xfv5ylgfBl-_c1H8AfeAoA2v-YGgpLdEwa-kbUxaJYTBMO0mhqg0lVCmaYvXfmJRgXXs" className="size-4 opacity-70" />
                      <p className="text-sm text-text-secondary truncate">{selectedUser.email}</p>
                    </div>
                    <div className="mt-4 flex items-center gap-6">
                      <label className="flex items-center gap-2 cursor-pointer group">
                        <input type="radio" name="role" defaultChecked={selectedUser.role === 'User'} className="size-4 text-primary border-border-light focus:ring-primary" />
                        <span className="text-sm font-medium text-text-main dark:text-white group-hover:text-primary">一般ユーザー</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer group">
                        <input type="radio" name="role" defaultChecked={selectedUser.role === 'Admin'} className="size-4 text-primary border-border-light focus:ring-primary" />
                        <span className="text-sm font-medium text-text-main dark:text-white group-hover:text-primary">管理者</span>
                      </label>
                    </div>
                  </div>
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <h3 className="text-base font-bold text-text-main dark:text-white">在庫タイプ別 アクセス権限設定</h3>
                  <p className="text-xs text-text-secondary mt-1">各在庫カテゴリへのアクセス可否と、許可する操作を選択してください。</p>
                </div>
                
                <div className="border border-border-light dark:border-border-dark rounded-xl overflow-hidden divide-y divide-border-light dark:divide-border-dark">
                  <div className="grid grid-cols-12 bg-gray-50 dark:bg-gray-800/50 py-3 px-4 text-[10px] font-bold text-text-secondary uppercase tracking-wider">
                    <div className="col-span-3">在庫タイプ</div>
                    <div className="col-span-2 text-center">アクセス</div>
                    <div className="col-span-7">操作権限詳細</div>
                  </div>
                  
                  {[
                    { id: '1', name: '文房具', active: false },
                    { id: '2', name: 'PC機器', active: true },
                    { id: '3', name: '家具', active: false },
                    { id: '4', name: '梱包資材', active: false },
                  ].map(item => (
                    <div key={item.id} className={`grid grid-cols-12 py-5 px-4 items-center transition-colors ${item.active ? 'bg-primary/5 border-l-4 border-primary' : 'hover:bg-gray-50 dark:hover:bg-gray-800/30'}`}>
                      <div className="col-span-3 text-sm font-bold text-text-main dark:text-white">{item.name}</div>
                      <div className="col-span-2 flex justify-center">
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input type="checkbox" className="sr-only peer" defaultChecked={item.active} />
                          <div className="w-10 h-5.5 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4.5 after:w-4.5 after:transition-all peer-checked:bg-primary"></div>
                        </label>
                      </div>
                      <div className={`col-span-7 pl-2 transition-opacity ${item.active ? 'opacity-100' : 'opacity-40 pointer-events-none'}`}>
                        <div className="flex flex-wrap gap-x-4 gap-y-2">
                          {['閲覧', '編集', '移動', '追加', 'インポート'].map(action => (
                            <label key={action} className="flex items-center gap-1.5 cursor-pointer">
                              <input type="checkbox" defaultChecked={action === '閲覧' && item.active} className="rounded border-gray-300 text-primary focus:ring-primary size-3.5" />
                              <span className="text-xs font-medium">{action}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="px-6 py-5 border-t border-border-light dark:border-border-dark flex items-center justify-end gap-3 bg-gray-50 dark:bg-surface-dark">
              <button onClick={() => setIsPanelOpen(false)} className="px-5 py-2 rounded-lg border border-border-light dark:border-border-dark text-sm font-bold text-text-secondary hover:bg-gray-100 transition-colors">キャンセル</button>
              <button className="px-6 py-2 rounded-lg bg-primary hover:bg-primary-hover text-white text-sm font-bold shadow-md shadow-primary/20 transition-all">変更を保存</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserManagement;
