import { useState } from 'react';
import SearchBar from './components/SearchBar';
import UserCard from './components/UserCard';
import RepoGrid from './components/RepoGrid';

function App() {
	const [user, setUser] = useState(null);
	const [repos, setRepos] = useState([]);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState(null);

	const handleSearch = async (username) => {
		if (!username.trim()) return;
		setLoading(true);
		setError(null);
		setUser(null);
		setRepos([]);

		try {
			const [userRes, reposRes] = await Promise.all([
				fetch(`https://api.github.com/users/${username}`),
				fetch(
					`https://api.github.com/users/${username}/repos?sort=stars&per_page=6`,
				),
			]);

			if (!userRes.ok) throw new Error('User not found');

			const userData = await userRes.json();
			const reposData = await reposRes.json();

			setUser(userData);
			setRepos(reposData);
		} catch (err) {
			setError(err.message);
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className='min-h-screen bg-[#080C14] text-[#E8EDF5] font-sans'>
			<div className='max-w-4xl mx-auto px-6 py-12'>
				<div className='text-center mb-10'>
					<h1 className='text-3xl font-bold text-[#F5A623] tracking-tight'>
						devlens
					</h1>
					<p className='text-[#64748B] text-sm mt-2'>
						Search any GitHub profile
					</p>
				</div>

				<SearchBar onSearch={handleSearch} />

				{loading && (
					<div className='flex flex-col items-center py-16 gap-3'>
						<div className='w-6 h-6 rounded-full border-2 border-[#1C2740] border-t-[#F5A623] animate-spin' />
						<span className='text-[#64748B] text-sm'>Fetching profile...</span>
					</div>
				)}

				{error && (
					<div className='text-center py-16 text-red-400 text-sm'>{error}</div>
				)}

				{user && (
					<div className='grid grid-cols-1 sm:grid-cols-[220px_1fr] gap-6 mt-10'>
						<UserCard user={user} />
						<RepoGrid repos={repos} />
					</div>
				)}
			</div>
		</div>
	);
}

export default App;
