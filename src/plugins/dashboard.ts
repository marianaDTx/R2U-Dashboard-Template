import DashboardPlugin, { type DashboardPluginConfiguration } from '@r2ut/r2ut-dashboards-apexcharts';
import {
    NInput,
    NInputNumber,
    NColorPicker,
    NSelect,
    NSwitch,
    NFormItem,
    NButton
} from 'naive-ui';

const config: DashboardPluginConfiguration = {
    inputComponents: {
        TextInput: NInput,
        NumberInput: NInputNumber,
        ColorInput: NColorPicker,
        SelectInput: NSelect,
        SwitchInput: NSwitch,
        FormItem: NFormItem,
        ButtonItem: NButton,
    },
    graphUiSchema: {
        XY: {
            config: {
                legend: {
                    markers: {
                        strokeWidth: 0,
                    },
                },
            },
        },
    },
};

export default {
    install(app: any) {
        app.use(DashboardPlugin, config);
    }
};
