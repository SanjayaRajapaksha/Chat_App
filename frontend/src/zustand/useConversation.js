// import { create } from "zustand";

// const useConversation = create((set) => ({
// 	selectedConversation: null,
// 	setSelectedConversation: (selectedConversation) => set({ selectedConversation }),
// 	messages: [],
// 	setMessages: (messages) => set({ messages }),
// }));

// export default useConversation;

import { create } from "zustand";

const useConversation = create((set) => ({
	selectedConversation: null,

	setSelectedConversation: (selectedConversation) =>
		set({
			selectedConversation,
			messages: [], // clear old chat messages when selecting new user
		}),

	messages: [],

	setMessages: (messages) =>
		set({
			messages,
		}),

	clearMessages: () =>
		set({
			messages: [],
		}),
}));

export default useConversation;