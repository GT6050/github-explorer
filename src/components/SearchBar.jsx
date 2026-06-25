import { useState } from 'react';

function SearchBar({ onSearch }) {
	const [input, setInput] = useState('');

	const handleSubmit = (e) => {
		e.preventDefault();
		onSearch(input);
	};

	return (
		<form
			onSubmit={handleSubmit}
			className='flex items-center gap-2 bg-[#0F1623] border border-[#1C2740] rounded-xl px-4 py-2 max-w-lg mx-auto'>
			<input
				type='text'
				value={input}
				onChange={(e) => setInput(e.target.value)}
				placeholder='Enter a GitHub username...'
				className='flex-1 bg-transparent outline-none text-[#E8EDF5] placeholder-[#64748B] text-sm'
			/>
			<button
				type='submit'
				className='bg-[#F5A623] text-[#080C14] text-sm font-semibold px-4 py-1.5 rounded-lg hover:opacity-90 transition-opacity'>
				Search
			</button>
		</form>
	);
}

export default SearchBar;
