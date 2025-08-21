import { useForm } from 'react-hook-form';
import { directory_types } from '@shared/types/directory';
import { useDirectory } from "@features/directory/model/directory_context";

export function NewDirectory({ action } : { action: () => void; }) {
    const { create_directory } = useDirectory();
    const { handleSubmit, register, reset, formState: { errors, isSubmitting } } = useForm<directory_types>({ mode: 'onChange'});

    async function onSubmit(data: directory_types) {
        try {
            console.log('Отправка данных:', data);
            await create_directory(data);
            reset();
            action();
        } catch (error) {
            console.error('Ошибка при создании директории: ', error);
        }
    }

    return (
        <>
            <form onSubmit={handleSubmit(onSubmit)} className='flex flex-col justify-center items-center'>
                <input type="text" className='text-white bg-primary text-xl px-10 
                        py-2 rounded-xl active:bg-slate-700 focus-visible:bg-slate-700' 
                        placeholder='Название директории' {...register('directory_name', {
                            required: 'Название обязательно'
                })}/>
                {errors.directory_name && (
                    <span className='text-red-400 text-center text-xl'>{errors.directory_name.message}</span>
                )}

                <div className="flex flex-row gap-4 pt-2">
                    <button type="submit" disabled={isSubmitting}
                        className='text-white text-2xl bg-slate-500 rounded-2xl
                            active:bg-slate-700 focus-visible:bg-slate-700 px-4 py-1'>
                        { isSubmitting ? 'Создание...' : 'Создать'}
                    </button>
                    <button className='text-white text-2xl bg-slate-500 rounded-2xl
                            active:bg-slate-700 focus-visible:bg-slate-700 px-4 py-1' onClick={action}>
                        Отменить
                    </button>
                </div>
            </form>
        </>
    )

}