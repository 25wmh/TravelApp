import router from '@ohos.router';
import { Destination } from '../model/TravelModels';
import { AppColors } from '../common/AppColors';
import { FavoriteService } from '../common/FavoriteService';

@Component
export struct DestinationCard {
  @Prop destination: Destination;
  @State isFavorite: boolean = false;

  aboutToAppear(): void {
    this.isFavorite = FavoriteService.isFavorite(this.destination.id);
  }

  build() {
    Stack() {
      Column() {
        Stack() {
          Image(this.destination.image)
            .width('100%')
            .height(130)
            .objectFit(ImageFit.Cover)
            .borderRadius({ topLeft: 14, topRight: 14 })

          Text(this.destination.category)
            .fontSize(11)
            .fontColor(Color.White)
            .backgroundColor('#99000000')
            .borderRadius(10)
            .padding({ left: 8, right: 8, top: 3, bottom: 3 })
            .margin({ left: 8, top: 8 })
        }
        .width('100%')
        .height(130)

        Column() {
          Row() {
            Text(this.destination.name)
              .fontSize(15)
              .fontWeight(FontWeight.Bold)
              .fontColor(AppColors.TextMain)
              .maxLines(1)
              .textOverflow({ overflow: TextOverflow.Ellipsis })
            Blank()
            Text('⭐ ' + this.destination.rating.toFixed(1))
              .fontSize(12)
              .fontColor(AppColors.Accent)
          }
          .width('100%')
          .margin({ top: 10 })

          Text(this.destination.province + ' · ' + this.destination.city)
            .fontSize(12)
            .fontColor(AppColors.TextSub)
            .margin({ top: 5 })

          Row() {
            Text('¥' + this.destination.price)
              .fontSize(15)
              .fontWeight(FontWeight.Bold)
              .fontColor('#FF6B4A')
            Text(' 起/人')
              .fontSize(11)
              .fontColor(AppColors.TextSub)
          }
          .width('100%')
          .margin({ top: 8 })
        }
        .padding({ left: 12, right: 12, top: 4, bottom: 12 })
        .alignItems(HorizontalAlign.Start)
      }
      .width('100%')
      .onClick(() => {
        router.pushUrl({ url: 'pages/DetailPage', params: { id: this.destination.id } });
      })

      Row() {
        Blank()
        Text(this.isFavorite ? '❤️' : '🤍')
          .fontSize(18)
          .padding({ left: 5, right: 5, top: 3, bottom: 3 })
          .backgroundColor('#CCFFFFFF')
          .borderRadius(20)
          .onClick(() => {
            const added: boolean = FavoriteService.toggle(this.destination.id);
            this.isFavorite = added;
          })
      }
      .width('100%')
      .height(130)
      .padding({ left: 8, right: 8, top: 8 })
      .alignItems(VerticalAlign.Top)
      .hitTestBehavior(HitTestMode.Transparent)
    }
    .width('100%')
    .backgroundColor(AppColors.Card)
    .borderRadius(14)
    .shadow({ radius: 8, color: '#14000000', offsetY: 2 })
  }
}
