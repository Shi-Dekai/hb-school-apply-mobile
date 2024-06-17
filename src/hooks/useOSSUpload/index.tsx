import { GupoUploader } from '@src/components/UI';
import { showLoadingToast, closeToast } from '@src/utils/toast';
import { type FunctionalComponent, ref } from 'vue';
import axios from 'axios';
import { getOSSConfig } from '@src/hooks/useOSSUpload/server';

type UploadToOSS = (option: { file: File; type: string }) => Promise<string>;

export const useOSSUpload = (options?: {
    dirType?: string;
}): {
    OSSUpload: FunctionalComponent<{ onSuccess: (url: string) => void }>;
    uploadToOSS: UploadToOSS;
} => {
    const fileList = ref([]);
    const uploadToOSS: UploadToOSS = async ({ file, type }) => {
        const { data = {} } = await getOSSConfig({
            ext: `.${file.name.split('.').pop()!.toLowerCase()}`,
            type,
        });
        const formData = new FormData();
        formData.append('key', data.key);
        formData.append('name', file.name);
        formData.append('policy', data.config.policy);
        formData.append('OSSAccessKeyId', data.config.accessid);
        formData.append('success_action_status', '200');
        formData.append('callback', '');
        formData.append('signature', data.config.signature);
        formData.append('file', file);
        await axios.post(data.config.host, formData);
        return data.url;
    };

    return {
        uploadToOSS,
        OSSUpload: (props, context) => (
            <GupoUploader
                modelValue={fileList.value}
                onUpdate:modelValue={e => (fileList.value = e)}
                after-read={async (e: { file: any }) => {
                    showLoadingToast();
                    const url = await uploadToOSS({ file: e.file, type: options?.dirType || 'img' });
                    context.emit('success', url);
                    closeToast();
                }}
                preview-image={false}
            >
                {context.slots.default?.()}
            </GupoUploader>
        ),
    };
};
