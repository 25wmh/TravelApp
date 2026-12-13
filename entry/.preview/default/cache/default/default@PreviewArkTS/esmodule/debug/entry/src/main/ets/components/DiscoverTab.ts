if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface DiscoverTab_Params {
    activeFilter?: number;
    notes?: TravelNote[];
    filters?: string[];
}
import router from "@ohos:router";
import promptAction from "@ohos:promptAction";
import { TravelRepository } from "@normalized:N&&&entry/src/main/ets/model/TravelModels&";
import type { Destination, TravelNote } from "@normalized:N&&&entry/src/main/ets/model/TravelModels&";
import { AppColors } from "@normalized:N&&&entry/src/main/ets/common/AppColors&";
export class DiscoverTab extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__activeFilter = new ObservedPropertySimplePU(0, this, "activeFilter");
        this.__notes = new ObservedPropertyObjectPU(TravelRepository.notes, this, "notes");
        this.filters = ['推荐', '海岛', '古城', '山水'];
        this.setInitiallyProvidedValue(params);
        this.declareWatch("activeFilter", this.onFilterChange);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: DiscoverTab_Params) {
        if (params.activeFilter !== undefined) {
            this.activeFilter = params.activeFilter;
        }
        if (params.notes !== undefined) {
            this.notes = params.notes;
        }
        if (params.filters !== undefined) {
            this.filters = params.filters;
        }
    }
    updateStateVars(params: DiscoverTab_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__activeFilter.purgeDependencyOnElmtId(rmElmtId);
        this.__notes.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__activeFilter.aboutToBeDeleted();
        this.__notes.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __activeFilter: ObservedPropertySimplePU<number>;
    get activeFilter() {
        return this.__activeFilter.get();
    }
    set activeFilter(newValue: number) {
        this.__activeFilter.set(newValue);
    }
    private __notes: ObservedPropertyObjectPU<TravelNote[]>;
    get notes() {
        return this.__notes.get();
    }
    set notes(newValue: TravelNote[]) {
        this.__notes.set(newValue);
    }
    private readonly filters: string[];
    onFilterChange(changedPropertyName: string): void {
        if (this.activeFilter === 0) {
            this.notes = TravelRepository.notes;
            return;
        }
        const keyword: string = this.filters[this.activeFilter];
        const list: TravelNote[] = [];
        for (const note of TravelRepository.notes) {
            const dest: Destination | undefined = TravelRepository.getById(note.destinationId);
            if (dest !== undefined && dest.category.indexOf(keyword) >= 0) {
                list.push(note);
            }
        }
        if (list.length === 0) {
            this.notes = TravelRepository.notes;
            promptAction.showToast({ message: '该分类暂无游记，为你展示全部' });
        }
        else {
            this.notes = list;
        }
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Scroll.create();
            Scroll.debugLine("entry/src/main/ets/components/DiscoverTab.ets(36:5)", "entry");
            Scroll.scrollBar(BarState.Off);
            Scroll.width('100%');
            Scroll.height('100%');
            Scroll.backgroundColor(AppColors.Background);
        }, Scroll);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/components/DiscoverTab.ets(37:7)", "entry");
            Column.width('100%');
            Column.padding({ bottom: 24 });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('发现');
            Text.debugLine("entry/src/main/ets/components/DiscoverTab.ets(38:9)", "entry");
            Text.fontSize(24);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor(AppColors.TextMain);
            Text.width('100%');
            Text.padding({ left: 16, top: 18, bottom: 12 });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('看看别人眼中的风景');
            Text.debugLine("entry/src/main/ets/components/DiscoverTab.ets(45:9)", "entry");
            Text.fontSize(13);
            Text.fontColor(AppColors.TextSub);
            Text.width('100%');
            Text.padding({ left: 16, bottom: 14 });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Scroll.create();
            Scroll.debugLine("entry/src/main/ets/components/DiscoverTab.ets(51:9)", "entry");
            Scroll.scrollable(ScrollDirection.Horizontal);
            Scroll.scrollBar(BarState.Off);
            Scroll.width('100%');
            Scroll.margin({ bottom: 16 });
        }, Scroll);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 10 });
            Row.debugLine("entry/src/main/ets/components/DiscoverTab.ets(52:11)", "entry");
            Row.padding({ left: 16, right: 16 });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            ForEach.create();
            const forEachItemGenFunction = (_item, index: number) => {
                const item = _item;
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create(item);
                    Text.debugLine("entry/src/main/ets/components/DiscoverTab.ets(54:15)", "entry");
                    Text.fontSize(13);
                    Text.fontColor(index === this.activeFilter ? Color.White : AppColors.TextSub);
                    Text.backgroundColor(index === this.activeFilter ? AppColors.Primary : AppColors.Card);
                    Text.borderRadius(16);
                    Text.padding({ left: 14, right: 14, top: 7, bottom: 7 });
                    Text.onClick(() => {
                        this.activeFilter = index;
                    });
                }, Text);
                Text.pop();
            };
            this.forEachUpdateFunction(elmtId, this.filters, forEachItemGenFunction, (item: string) => item, true, false);
        }, ForEach);
        ForEach.pop();
        Row.pop();
        Scroll.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/components/DiscoverTab.ets(72:9)", "entry");
            Column.width('100%');
            Column.padding({ left: 16, right: 16 });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            ForEach.create();
            const forEachItemGenFunction = _item => {
                const note = _item;
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Column.create();
                    Column.debugLine("entry/src/main/ets/components/DiscoverTab.ets(74:13)", "entry");
                    Column.width('100%');
                    Column.backgroundColor(AppColors.Card);
                    Column.borderRadius(14);
                    Column.margin({ bottom: 14 });
                    Column.onClick(() => {
                        router.pushUrl({ url: 'pages/DetailPage', params: { id: note.destinationId } });
                    });
                }, Column);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Stack.create();
                    Stack.debugLine("entry/src/main/ets/components/DiscoverTab.ets(75:15)", "entry");
                    Stack.width('100%');
                    Stack.height(180);
                    Stack.borderRadius({ topLeft: 14, topRight: 14 });
                }, Stack);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Image.create(note.image);
                    Image.debugLine("entry/src/main/ets/components/DiscoverTab.ets(76:17)", "entry");
                    Image.width('100%');
                    Image.height(180);
                    Image.objectFit(ImageFit.Cover);
                }, Image);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Row.create();
                    Row.debugLine("entry/src/main/ets/components/DiscoverTab.ets(80:17)", "entry");
                    Row.width('100%');
                    Row.justifyContent(FlexAlign.End);
                    Row.padding(10);
                }, Row);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create('❤ ' + note.likes);
                    Text.debugLine("entry/src/main/ets/components/DiscoverTab.ets(81:19)", "entry");
                    Text.fontSize(12);
                    Text.fontColor(Color.White);
                    Text.backgroundColor('#99000000');
                    Text.borderRadius(12);
                    Text.padding({ left: 8, right: 8, top: 4, bottom: 4 });
                }, Text);
                Text.pop();
                Row.pop();
                Stack.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Column.create();
                    Column.debugLine("entry/src/main/ets/components/DiscoverTab.ets(96:15)", "entry");
                    Column.padding({ left: 14, right: 14, top: 12, bottom: 14 });
                    Column.alignItems(HorizontalAlign.Start);
                }, Column);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create(note.title);
                    Text.debugLine("entry/src/main/ets/components/DiscoverTab.ets(97:17)", "entry");
                    Text.fontSize(16);
                    Text.fontWeight(FontWeight.Bold);
                    Text.fontColor(AppColors.TextMain);
                    Text.maxLines(1);
                    Text.textOverflow({ overflow: TextOverflow.Ellipsis });
                }, Text);
                Text.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Row.create();
                    Row.debugLine("entry/src/main/ets/components/DiscoverTab.ets(103:17)", "entry");
                    Row.width('100%');
                    Row.margin({ top: 10 });
                }, Row);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create(note.avatar + '  ' + note.author);
                    Text.debugLine("entry/src/main/ets/components/DiscoverTab.ets(104:19)", "entry");
                    Text.fontSize(12);
                    Text.fontColor(AppColors.TextSub);
                }, Text);
                Text.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Blank.create();
                    Blank.debugLine("entry/src/main/ets/components/DiscoverTab.ets(107:19)", "entry");
                }, Blank);
                Blank.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create('查看目的地 ›');
                    Text.debugLine("entry/src/main/ets/components/DiscoverTab.ets(108:19)", "entry");
                    Text.fontSize(12);
                    Text.fontColor(AppColors.Primary);
                }, Text);
                Text.pop();
                Row.pop();
                Column.pop();
                Column.pop();
            };
            this.forEachUpdateFunction(elmtId, this.notes, forEachItemGenFunction, (note: TravelNote) => note.id.toString(), false, false);
        }, ForEach);
        ForEach.pop();
        Column.pop();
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
    storePreviewComponents(1, "DiscoverTab", new DiscoverTab(undefined, {}));
    previewComponent();
}
else {
}
