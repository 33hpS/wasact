import React from 'react';
import { Link, useLocation } from 'react-router';

interface MainLayoutProps {
	children: React.ReactNode;
}

const NAV_ITEMS: Array<{ path: string; label: string }> = [
	{ path: '/', label: 'Главная' },
	{ path: '/analytics', label: 'Аналитика' },
	{ path: '/history', label: 'История' },
	{ path: '/checkin', label: 'Терминал' },
	{ path: '/products', label: 'Продукты' }
];

export const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
	const location = useLocation();
	return (
		<div className="min-h-screen flex flex-col bg-gray-50">
			<header className="bg-white border-b shadow-sm">
				<div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
					<div className="font-bold text-lg tracking-tight">Производство</div>
					<nav className="flex gap-4" aria-label="Основная навигация">
						{NAV_ITEMS.map(item => {
							const active = location.pathname === item.path;
							return (
								<Link
									key={item.path}
									to={item.path}
									className={
										'text-sm px-3 py-2 rounded-md font-medium transition-colors ' +
										(active
											? 'bg-blue-600 text-white'
											: 'text-gray-600 hover:text-gray-900 hover:bg-gray-100')
									}
									aria-current={active ? 'page' : undefined}
								>
									{item.label}
								</Link>
							);
						})}
					</nav>
				</div>
			</header>
			<main className="flex-1 mx-auto w-full max-w-7xl p-4 md:p-6">{children}</main>
			<footer className="mt-auto border-t bg-white text-xs text-gray-500">
				<div className="mx-auto max-w-7xl px-4 py-3">© {new Date().getFullYear()} Производственная система</div>
			</footer>
		</div>
	);
};

export default MainLayout;

