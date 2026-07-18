# Engine là bộ step thuần: không runner, không StoragePort

Dù được gọi là "engine điều phối", storywright không sở hữu vòng lặp nào: nó expose 6 step function thuần (`plan`, `castCharacters`, `outline`, `draftBeatSheet`, `writeChapter`, `reviewChapter`) — artifact vào, artifact ra. Consumer (các tool generate novel có UI/UX riêng) nắm `StoryState`, tự quyết trình tự, tự lo persistence; "điều phối" của engine nằm *bên trong* một step: nạp tri thức nghề, lắp context, gọi model nhiều lượt, validate-retry.

## Considered Options

- **Autonomous runner + hook hỏi người dùng**: bị loại vì tranh quyền điều khiển với chính consumer — họ đã có vòng hội thoại riêng.
- **StoragePort** (`load`/`save` do consumer implement): bị loại vì engine chỉ cần *giá trị*, không cần biết lúc nào/ở đâu dữ liệu được lưu; ép granularity persistence lên consumer là seam thừa kiểu một-adapter.

## Consequences

- Chỉ còn hai điểm tiếp xúc: model (`LanguageModel` ai-sdk v7, bind qua `createStorywright`, override per-call) và kênh quan sát một chiều `onEvent` (tiến độ, delta kèm attempt, retry, validation) — không có streaming API riêng.
- Step thuần → test bằng cách truyền object vào, assert object ra; không mock storage, không I/O ẩn.
- Vòng review–sửa thuộc về consumer: `reviewChapter` trả report + verdict; sửa = gọi lại `writeChapter` với param `revision`. Engine không bao giờ tự loop tiêu tiền của consumer.
