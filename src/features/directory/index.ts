import { FindDirectories } from "./find_dir";
import { CreateDirectoryUI } from "./ui/created/create_dir_ui";

export function useDirectoryUI() {

    return {
        CreateDirectoryUI,
        FindDirectories
    }
}