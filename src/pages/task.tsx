import { FindDirectories } from '@features/directory/find_dir';
import { useDirectoryUI } from '@features/directory/index';
import { DirectoryProvider } from '@features/directory/model/directory_context';

export function DirectoryPage() {
    const { CreateDirectoryUI } = useDirectoryUI();
    return (
        <>
            <span className="flex justify-center py-2 text-white text-2xl">
                Мои задачи
            </span>
            <div className="flex justify-center pt-2">
                <DirectoryProvider>
                    <CreateDirectoryUI />
                    <FindDirectories />
                </DirectoryProvider>
            </div>

        </>
    )
}