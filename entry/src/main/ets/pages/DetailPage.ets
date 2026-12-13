import router from '@ohos.router';
import promptAction from '@ohos.promptAction';
import { Destination, TravelRepository } from '../model/TravelModels';
import { AppColors } from '../common/AppColors';
import { FavoriteService } from '../common/FavoriteService';

@Entry
@Component
struct DetailPage {
  @State destination: Destination | undefined = undefined;
  @State isFavorite: boolean = false;

  aboutToAppear(): void {
    const params: Record<string, number> = router.getParams() as Record<string, number>;
    if (params !== undefined && params.id !== undefined) {
      const dest: Destination | undefined = TravelRepository.getById(params.id);
      this.destination = dest;
      if (dest !== undefined) {
        this.isFavorite = FavoriteService.isFavorite(dest.id);
      }
    }
  }

  @Builder
  detailContent(dest: Destination) {
    Column() {
      Stack() {
        Image(dest.image)
          .width('100%')
          .height(300)
          .objectFit(ImageFit.Cover)

        Row() {
          Text('‹')
            .fontSize(34)
            .fontColor(Color.White)
            .width(38)
            .height(38)
            .textAlign(TextAlign.Center)
            .backgroundColor('#66000000')
            .borderRadius(19)
            .onClick(() => {
              router.back();
            })
          Blank()
          Text('分享')
            .fontSize(13)
            .fontColor(Color.White)
            .padding({ left: 12, right: 12, top: 8, bottom: 8 })
            .backgroundColor('#66000000')
            .borderRadius(16)
            .onClick(() => {
              promptAction.showToast({ message: '分享链接已复制（演示）' });
            })
        }
        .width('100%')
        .padding({ left: 16, right: 16, top: 16 })
        .alignItems(VerticalAlign.Center)
      }
      .width('100%')
      .height(300)

      Column() {
        Row() {
          Text(dest.name)
            .fontSize(23)
            .fontWeight(FontWeight.Bold)
            .fontColor(AppColors.TextMain)
            .layoutWeight(1)
          Text('⭐ ' + dest.rating.toFixed(1))
            .fontSize(15)
            .fontWeight(FontWeight.Bold)
            .fontColor(AppColors.Accent)
        }
        .width('100%')

        Text(dest.province + ' · ' + dest.city)
          .fontSize(13)
          .fontColor(AppColors.TextSub)
          .margin({ top: 8 })

        Row({ space: 8 }) {
          ForEach(dest.tags, (tag: string) => {
            Text(tag)
              .fontSize(12)
              .fontColor(AppColors.Primary)
              .backgroundColor(AppColors.PrimaryLight)
              .borderRadius(12)
              .padding({ left: 10, right: 10, top: 5, bottom: 5 })
          }, (tag: string) => tag)
        }
        .margin({ top: 14 })

        Row() {
          Column() {
            Text('📅')
              .fontSize(19)
            Text('建议时长')
              .fontSize(11)
              .fontColor(AppColors.TextSub)
              .margin({ top: 6 })
            Text(dest.duration)
              .fontSize(13)
              .fontWeight(FontWeight.Medium)
              .fontColor(AppColors.TextMain)
              .margin({ top: 2 })
          }
          .layoutWeight(1)

          Column() {
            Text('🍃')
              .fontSize(19)
            Text('最佳季节')
              .fontSize(11)
              .fontColor(AppColors.TextSub)
              .margin({ top: 6 })
            Text(dest.bestSeason)
              .fontSize(12)
              .fontWeight(FontWeight.Medium)
              .fontColor(AppColors.TextMain)
              .margin({ top: 2 })
              .maxLines(2)
          }
          .layoutWeight(1)

          Column() {
            Text('💰')
              .fontSize(19)
            Text('参考价格')
              .fontSize(11)
              .fontColor(AppColors.TextSub)
              .margin({ top: 6 })
            Text('¥' + dest.price + ' 起')
              .fontSize(13)
              .fontWeight(FontWeight.Medium)
              .fontColor('#FF6B4A')
              .margin({ top: 2 })
          }
          .layoutWeight(1)
        }
        .width('100%')
        .backgroundColor(AppColors.Card)
        .borderRadius(14)
        .padding(14)
        .margin({ top: 20 })

        Text('目的地介绍')
          .fontSize(17)
          .fontWeight(FontWeight.Bold)
          .fontColor(AppColors.TextMain)
          .margin({ top: 22, bottom: 10 })

        Text(dest.description)
          .fontSize(14)
          .fontColor('#4B5563')
          .lineHeight(24)
          .width('100%')

        Text('行程亮点')
          .fontSize(17)
          .fontWeight(FontWeight.Bold)
          .fontColor(AppColors.TextMain)
          .margin({ top: 22, bottom: 10 })

        Column() {
          Row() {
            Text('✨')
              .fontSize(16)
            Text('深入当地，体验最地道的风土人情')
              .fontSize(13)
              .fontColor(AppColors.TextMain)
              .layoutWeight(1)
              .padding({ left: 8 })
          }
          .width('100%')
          .padding({ top: 8, bottom: 8 })

          Row() {
            Text('📷')
              .fontSize(16)
            Text('精选摄影机位，记录旅途高光时刻')
              .fontSize(13)
              .fontColor(AppColors.TextMain)
              .layoutWeight(1)
              .padding({ left: 8 })
          }
          .width('100%')
          .padding({ top: 8, bottom: 8 })

          Row() {
            Text('🛋️')
              .fontSize(16)
            Text('舒适行程安排，留足自由探索时间')
              .fontSize(13)
              .fontColor(AppColors.TextMain)
              .layoutWeight(1)
              .padding({ left: 8 })
          }
          .width('100%')
          .padding({ top: 8, bottom: 8 })
        }
        .width('100%')
        .backgroundColor(AppColors.Card)
        .borderRadius(14)
        .padding({ left: 14, right: 14 })
        .margin({ bottom: 24 })
      }
      .width('100%')
      .padding({ left: 16, right: 16, top: 18 })
      .alignItems(HorizontalAlign.Start)
    }
    .width('100%')
    .backgroundColor(AppColors.Background)
  }

  build() {
    Column() {
      if (this.destination !== undefined) {
        Scroll() {
          this.detailContent(this.destination)
        }
        .scrollBar(BarState.Off)
        .layoutWeight(1)
        .width('100%')

        Row() {
          Column() {
            Text(this.isFavorite ? '❤️' : '🤍')
              .fontSize(22)
            Text('收藏')
              .fontSize(11)
              .fontColor(AppColors.TextSub)
              .margin({ top: 2 })
          }
          .width(56)
          .onClick(() => {
            if (this.destination !== undefined) {
              this.isFavorite = FavoriteService.toggle(this.destination.id);
              promptAction.showToast({ message: this.isFavorite ? '已加入收藏' : '已取消收藏' });
            }
          })

          Button('立即预订  ¥' + this.destination.price)
            .fontSize(16)
            .fontColor(Color.White)
            .backgroundColor(AppColors.Primary)
            .borderRadius(24)
            .layoutWeight(1)
            .height(46)
            .onClick(() => {
              promptAction.showToast({ message: '预订功能演示，可对接后端接口' });
            })
        }
        .width('100%')
        .padding({ left: 16, right: 16, top: 10, bottom: 16 })
        .backgroundColor(Color.White)
      } else {
        Column() {
          Text('🌍')
            .fontSize(48)
          Text('未找到该目的地')
            .fontSize(16)
            .fontColor(AppColors.TextSub)
            .margin({ top: 12 })
          Button('返回首页')
            .margin({ top: 20 })
            .onClick(() => {
              router.back();
            })
        }
        .width('100%')
        .height('100%')
        .justifyContent(FlexAlign.Center)
      }
    }
    .width('100%')
    .height('100%')
    .backgroundColor(AppColors.Background)
  }
}
