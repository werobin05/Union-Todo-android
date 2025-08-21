import { invoke } from '@tauri-apps/api/core';
import { directory_context_type } from '@shared/types/directory';
import type { directory_types, find_directories } from '@shared/types/directory';
import { createContext, ReactNode, useContext, useState } from "react";

const DIR_CONTEXT = createContext<directory_context_type | undefined>(undefined);

export function DirectoryProvider({ children }: { children: ReactNode }) {
    const [error, setError] = useState<string | null>(null);
    const [entries, setEntries] = useState<find_directories[]>([]);

    async function find_directory() {
        try {
            const res = await invoke<find_directories[]>('find_directory')
            setEntries(res);
        } catch (error) {
            setError('Ошибка при загрузки директории');
        }
    }

    async function create_directory(dir: directory_types) {
        try {
            const new_dir = await invoke<find_directories>('add_dir', {
                directoryName: dir.directory_name
            });
            console.log("Отправка в invoke:", { directoryName: dir.directory_name });
            setEntries(prev => {
                if (!new_dir) return prev;
                const new_entires = [...prev];
                const index = new_entires.findIndex(dir => dir.directory_id > new_dir.directory_id);
                if (index === -1) {
                    new_entires.push(new_dir);
                } else {
                    new_entires.splice(index, 0, new_dir);
                };
                
                console.log(new_entires);
                return new_entires;
            })
            
        } catch (error) {
            setError('Ошибка при создании')
            console.error(error)
        }
    }


    return (
        <DIR_CONTEXT.Provider value={{ entries, find_directory, create_directory, setEntries, setError, error, reload }}>
            { children }
        </DIR_CONTEXT.Provider>
    )
}

export function useDirectory() {
    const context = useContext(DIR_CONTEXT);
    if (!context) {
        throw new Error('useDirectory must be used within a DirectoryProvider');
    }

    return context;
}

function reload() {
    throw new Error('Function not implemented.');
}
