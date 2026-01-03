function saveData() {
    // 1. 获取你在输入框里填的内容
    const weight = document.getElementById('myWeight').value;
    const exercise = document.getElementById('ddExercise').value;

    // 2. 如果你填了体重，就把它更新到顶部的“阿强体重”卡片上
    if (weight) {
        document.getElementById('my-weight-display').innerText = weight + ' kg';
    }

    // 3. 如果你填了运动时间，就把它更新到顶部的“当当运动”卡片上
    if (exercise) {
        document.getElementById('dd-exercise-display').innerText = exercise + ' min';
    }

    // 4. 弹出一个温馨提示
    if (weight || exercise) {
        alert('✅ 保存成功！阿强加油，为了健康我们要坚持控糖哦！');
    } else {
        alert(⚠️ 请先输入一点数据再保存吧~');
    }
}