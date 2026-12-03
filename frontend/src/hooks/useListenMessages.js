// import { useEffect } from "react";

// import { useSocketContext } from "../context/SocketContext";
// import useConversation from "../zustand/useConversation";

// import notificationSound from "../assets/sounds/notification.mp3";

// const useListenMessages = () => {
// 	const { socket } = useSocketContext();
// 	const { messages, setMessages } = useConversation();

// 	useEffect(() => {
// 		socket?.on("newMessage", (newMessage) => {
// 			newMessage.shouldShake = true;
// 			const sound = new Audio(notificationSound);
// 			sound.play();
// 			setMessages([...messages, newMessage]);
// 		});

// 		return () => socket?.off("newMessage");
// 	}, [socket, setMessages, messages]);
// };
// export default useListenMessages;


import { useEffect } from "react";
import { useSocketContext } from "../context/SocketContext";
import useConversation from "../zustand/useConversation";
import notificationSound from "../assets/sounds/notification.mp3";


const useListenMessages = () => {

	const { socket } = useSocketContext();

	const {
		messages,
		setMessages,
		selectedConversation,
	} = useConversation();



	useEffect(()=>{


		socket?.on(
			"newMessage",
			(newMessage)=>{
				if (newMessage.senderId !== selectedConversation?._id) return;


				newMessage.shouldShake = true;


				const sound =
					new Audio(notificationSound);

				sound.play();



				setMessages([
					...(Array.isArray(messages)
						? messages
						: []),
					newMessage
				]);

			}
		);



		return ()=>{

			socket?.off(
				"newMessage"
			);

		};


	},[
		socket,
		messages,
		setMessages,
		selectedConversation?._id,
	]);


};


export default useListenMessages;