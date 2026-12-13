if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface ProfileTab_Params {
    menus?: MenuItem[];
}
import promptAction from "@ohos:promptAction";
import { AppColors } from "@normalized:N&&&entry/src/main/ets/common/AppColors&";
interface MenuItem {
    icon: string;
    title: string;
    desc: string;
}
export class ProfileTab extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.menus = [
            { icon: '📋', title: '我的订单', desc: '查看全部订单' },
            { icon: '❤️', title: '我的收藏', desc: '心愿清单' },
            { icon: '🕐', title: '浏览历史', desc: '最近看过的地方' },
            { icon: '🎫', title: '优惠券', desc: '2 张可用' },
            { icon: '⚙️', title: '设置', desc: '账号与隐私' },
            { icon: 'ℹ️', title: '关于我们', desc: '旅途 v1.0.0' }
        ];
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: ProfileTab_Params) {
        if (params.menus !== undefined) {
            this.menus = params.menus;
        }
    }
    updateStateVars(params: ProfileTab_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
    }
    aboutToBeDeleted() {
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private readonly menus: MenuItem[];
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Scroll.create();
            Scroll.debugLine("entry/src/main/ets/components/ProfileTab.ets(23:5)", "entry");
            Scroll.scrollBar(BarState.Off);
            Scroll.width('100%');
            Scroll.height('100%');
            Scroll.backgroundColor(AppColors.Background);
        }, Scroll);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/components/ProfileTab.ets(24:7)", "entry");
            Column.width('100%');
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/components/ProfileTab.ets(25:9)", "entry");
            Column.width('100%');
            Column.backgroundColor(AppColors.Card);
            Column.borderRadius(14);
            Column.margin({ left: 16, right: 16, top: 18, bottom: 16 });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.debugLine("entry/src/main/ets/components/ProfileTab.ets(26:11)", "entry");
            Row.width('100%');
            Row.padding(18);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('🧑‍✈️');
            Text.debugLine("entry/src/main/ets/components/ProfileTab.ets(27:13)", "entry");
            Text.fontSize(40);
            Text.width(72);
            Text.height(72);
            Text.textAlign(TextAlign.Center);
            Text.backgroundColor(AppColors.PrimaryLight);
            Text.borderRadius(36);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/components/ProfileTab.ets(35:13)", "entry");
            Column.alignItems(HorizontalAlign.Start);
            Column.layoutWeight(1);
            Column.padding({ left: 14 });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('旅行者');
            Text.debugLine("entry/src/main/ets/components/ProfileTab.ets(36:15)", "entry");
            Text.fontSize(19);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor(AppColors.TextMain);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('ID: 10086  ·  热爱每一行风景');
            Text.debugLine("entry/src/main/ets/components/ProfileTab.ets(40:15)", "entry");
            Text.fontSize(12);
            Text.fontColor(AppColors.TextSub);
            Text.margin({ top: 6 });
        }, Text);
        Text.pop();
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('›');
            Text.debugLine("entry/src/main/ets/components/ProfileTab.ets(49:13)", "entry");
            Text.fontSize(24);
            Text.fontColor(AppColors.TextSub);
        }, Text);
        Text.pop();
        Row.pop();
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.debugLine("entry/src/main/ets/components/ProfileTab.ets(61:9)", "entry");
            Row.width('100%');
            Row.backgroundColor(AppColors.Card);
            Row.borderRadius(14);
            Row.padding({ top: 16, bottom: 16 });
            Row.margin({ left: 16, right: 16, bottom: 16 });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/components/ProfileTab.ets(62:11)", "entry");
            Column.layoutWeight(1);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('12');
            Text.debugLine("entry/src/main/ets/components/ProfileTab.ets(63:13)", "entry");
            Text.fontSize(20);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor(AppColors.Primary);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('足迹');
            Text.debugLine("entry/src/main/ets/components/ProfileTab.ets(67:13)", "entry");
            Text.fontSize(12);
            Text.fontColor(AppColors.TextSub);
        }, Text);
        Text.pop();
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/components/ProfileTab.ets(73:11)", "entry");
            Column.layoutWeight(1);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('36');
            Text.debugLine("entry/src/main/ets/components/ProfileTab.ets(74:13)", "entry");
            Text.fontSize(20);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor(AppColors.Accent);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('收藏');
            Text.debugLine("entry/src/main/ets/components/ProfileTab.ets(78:13)", "entry");
            Text.fontSize(12);
            Text.fontColor(AppColors.TextSub);
        }, Text);
        Text.pop();
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/components/ProfileTab.ets(84:11)", "entry");
            Column.layoutWeight(1);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('8');
            Text.debugLine("entry/src/main/ets/components/ProfileTab.ets(85:13)", "entry");
            Text.fontSize(20);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor('#FF6B4A');
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('游记');
            Text.debugLine("entry/src/main/ets/components/ProfileTab.ets(89:13)", "entry");
            Text.fontSize(12);
            Text.fontColor(AppColors.TextSub);
        }, Text);
        Text.pop();
        Column.pop();
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/components/ProfileTab.ets(101:9)", "entry");
            Column.width('100%');
            Column.backgroundColor(AppColors.Card);
            Column.borderRadius(14);
            Column.margin({ left: 16, right: 16, bottom: 20 });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            ForEach.create();
            const forEachItemGenFunction = _item => {
                const item = _item;
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Row.create();
                    Row.debugLine("entry/src/main/ets/components/ProfileTab.ets(103:13)", "entry");
                    Row.width('100%');
                    Row.padding({ left: 16, right: 16, top: 14, bottom: 14 });
                    Row.onClick(() => {
                        promptAction.showToast({ message: item.title + '（演示功能）' });
                    });
                }, Row);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create(item.icon);
                    Text.debugLine("entry/src/main/ets/components/ProfileTab.ets(104:15)", "entry");
                    Text.fontSize(21);
                    Text.width(32);
                }, Text);
                Text.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create(item.title);
                    Text.debugLine("entry/src/main/ets/components/ProfileTab.ets(107:15)", "entry");
                    Text.fontSize(15);
                    Text.fontColor(AppColors.TextMain);
                    Text.layoutWeight(1);
                    Text.padding({ left: 8 });
                }, Text);
                Text.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create(item.desc);
                    Text.debugLine("entry/src/main/ets/components/ProfileTab.ets(112:15)", "entry");
                    Text.fontSize(12);
                    Text.fontColor(AppColors.TextSub);
                }, Text);
                Text.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create('›');
                    Text.debugLine("entry/src/main/ets/components/ProfileTab.ets(115:15)", "entry");
                    Text.fontSize(20);
                    Text.fontColor(AppColors.TextSub);
                    Text.margin({ left: 8 });
                }, Text);
                Text.pop();
                Row.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    If.create();
                    if (item.title !== '关于我们') {
                        this.ifElseBranchUpdateFunction(0, () => {
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Divider.create();
                                Divider.debugLine("entry/src/main/ets/components/ProfileTab.ets(126:15)", "entry");
                                Divider.color(AppColors.Divider);
                                Divider.margin({ left: 48 });
                            }, Divider);
                        });
                    }
                    else {
                        this.ifElseBranchUpdateFunction(1, () => {
                        });
                    }
                }, If);
                If.pop();
            };
            this.forEachUpdateFunction(elmtId, this.menus, forEachItemGenFunction, (item: MenuItem) => item.title, false, false);
        }, ForEach);
        ForEach.pop();
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('旅途 · 让每一次出发都值得期待');
            Text.debugLine("entry/src/main/ets/components/ProfileTab.ets(137:9)", "entry");
            Text.fontSize(12);
            Text.fontColor(AppColors.TextSub);
            Text.width('100%');
            Text.textAlign(TextAlign.Center);
            Text.margin({ bottom: 30 });
        }, Text);
        Text.pop();
        Column.pop();
        Scroll.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
    public __resetStateVarsOnReuse__Internal(params: Object): void {
    }
}
if (getPreviewComponentFlag()) {
    storePreviewComponents(1, "ProfileTab", new ProfileTab(undefined, {}));
    previewComponent();
}
else {
}
