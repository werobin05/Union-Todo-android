export interface directory_types {
    directory_name: string;
}

export interface find_directories {
    directory_id: number;
    directory_name: string;
    directory_path: string;
}

export interface find_tasks {
    task_id: number;
    task_name: string;
    status: 'Pending' | 'Done' | 'Close'
}

export interface task_types {
    task_name: string;
}

export interface directory_context_type {
    error: string | null;
    reload: () => void;
    entries: find_directories[];
    find_directory: (dir_id: number) => Promise<void>;
    create_directory: (dir: directory_types) => void;
    setError: React.Dispatch<React.SetStateAction<string | null>>;
    setEntries: React.Dispatch<React.SetStateAction<find_directories[]>>;
};