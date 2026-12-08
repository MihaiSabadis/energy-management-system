import { useEffect, useState} from "react";
import { Client } from "@stomp/stompjs";

function storageKey(userId) {
    return `notifications-${userId}`
}

function loadStored(userId){
    try{
        return JSON.parse(localStorage.getItem(storageKey(userId))) ?? []
    } catch {
        return []
    }
}

export function useNotifications(auth) {
    const enabled = auth?.role === 'CLIENT'
    const [items,setItems] = useState(() => (enabled ? loadStored(auth.userId) : []))
    const [latest,setLatest] = useState(null)

    // keep list in localStorage -> refresh-proof
    useEffect(() => {
        if(!enabled) return
        try{
            localStorage.setItem(storageKey(auth.userId), JSON.stringify(items))
        }catch {
            // list won't persist
        }
    }, [enabled, auth?.userId, items]);

    // one ws connection while a client is logged in
    useEffect(() => {
        if(!enabled) return

        const protocol = window.location.protocol === 'https:' ? 'wss' : 'ws'
        const client = new Client({
            brokerURL: `${protocol}://${window.location.host}/ws`,
            connectHeaders: { Authorization: `Bearer ${auth.token}` },
            reconnectDelay: 5000,
            onConnect: () => {
                client.subscribe('/user/queue/notifications', (frame) => {
                    const alert = { ...JSON.parse(frame.body), id: crypto.randomUUID() }
                    setItems((prev) => [alert, ...prev])
                    setLatest(alert)
                })
            }
        })
        client.activate()
        return () => {client.deactivate()};
    }, [enabled, auth?.userId, auth?.token]);

    const remove = (id) => setItems((prev) => prev.filter((n) => n.id !==id))

    const clearLatest = () => setLatest(null)

    return {items, latest, remove, clearLatest }
}