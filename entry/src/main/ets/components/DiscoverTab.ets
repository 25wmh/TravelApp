import router from '@ohos.router';
import promptAction from '@ohos.promptAction';
import { Destination, TravelNote, TravelRepository } from '../model/TravelModels';
import { AppColors } from '../common/AppColors';

@Preview
@Component
export struct DiscoverTab {
  @State @Watch('onFilterChange') activeFilter: number = 0;
  @State notes: TravelNote[] = TravelRepository.notes;

  private readonly filters: string[] = ['推荐', '海岛', '古城', '山水'];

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
    } else {
      this.notes = list;
    }
  }

  build() {
    Scroll() {
      Column() {
        Text('发现')
          .fontSize(24)
          .fontWeight(FontWeight.Bold)
          .fontColor(AppColors.TextMain)
          .width('100%')
          .padding({ left: 16, top: 18, bottom: 12 })

        Text('看看别人眼中的风景')
          .fontSize(13)
          .fontColor(AppColors.TextSub)
          .width('100%')
          .padding({ left: 16, bottom: 14 })

        Scroll() {
          Row({ space: 10 }) {
            ForEach(this.filters, (item: string, index: number) => {
              Text(item)
                .fontSize(13)
                .fontColor(index === this.activeFilter ? Color.White : AppColors.TextSub)
                .backgroundColor(index === this.activeFilter ? AppColors.Primary : AppColors.Card)
                .borderRadius(16)
                .padding({ left: 14, right: 14, top: 7, bottom: 7 })
                .onClick(() => {
                  this.activeFilter = index;
                })
            }, (item: string) => item)
          }
          .padding({ left: 16, right: 16 })
        }
        .scrollable(ScrollDirection.Horizontal)
        .scrollBar(BarState.Off)
        .width('100%')
        .margin({ bottom: 16 })

        Column() {
          ForEach(this.notes, (note: TravelNote) => {
            Column() {
              Stack() {
                Image(note.image)
                  .width('100%')
                  .height(180)
                  .objectFit(ImageFit.Cover)
                Row() {
                  Text('❤ ' + note.likes)
                    .fontSize(12)
                    .fontColor(Color.White)
                    .backgroundColor('#99000000')
                    .borderRadius(12)
                    .padding({ left: 8, right: 8, top: 4, bottom: 4 })
                }
                .width('100%')
                .justifyContent(FlexAlign.End)
                .padding(10)
              }
              .width('100%')
              .height(180)
              .borderRadius({ topLeft: 14, topRight: 14 })

              Column() {
                Text(note.title)
                  .fontSize(16)
                  .fontWeight(FontWeight.Bold)
                  .fontColor(AppColors.TextMain)
                  .maxLines(1)
                  .textOverflow({ overflow: TextOverflow.Ellipsis })
                Row() {
                  Text(note.avatar + '  ' + note.author)
                    .fontSize(12)
                    .fontColor(AppColors.TextSub)
                  Blank()
                  Text('查看目的地 ›')
                    .fontSize(12)
                    .fontColor(AppColors.Primary)
                }
                .width('100%')
                .margin({ top: 10 })
              }
              .padding({ left: 14, right: 14, top: 12, bottom: 14 })
              .alignItems(HorizontalAlign.Start)
            }
            .width('100%')
            .backgroundColor(AppColors.Card)
            .borderRadius(14)
            .margin({ bottom: 14 })
            .onClick(() => {
              router.pushUrl({ url: 'pages/DetailPage', params: { id: note.destinationId } });
            })
          }, (note: TravelNote) => note.id.toString())
        }
        .width('100%')
        .padding({ left: 16, right: 16 })
      }
      .width('100%')
      .padding({ bottom: 24 })
    }
    .scrollBar(BarState.Off)
    .width('100%')
    .height('100%')
    .backgroundColor(AppColors.Background)
  }
}
