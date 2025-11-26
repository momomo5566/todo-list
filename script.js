// 1. 必要な要素の取得
const todoText = document.getElementById('todo-text');
const addButton = document.getElementById('add-button');
const todoList = document.getElementById('todo-list');

// 2. イベントリスナーの設定
addButton.addEventListener('click', () => {
    addTask();
});

// 入力欄でEnterキーが押された時もaddTaskを実行
todoText.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTask();
    }
});

// 3. タスクの作成と追加を行う関数
const addTask = () => {
    const text = todoText.value.trim(); // 前後の空白を削除

    // 空のタスクは追加しない
    if (text === '') {
        alert('タスクを入力してください！');
        return;
    }

    // 新しいタスク要素（<li>）を作成
    const listItem = document.createElement('li');

    // タスク名を表示する<span>を作成
    const taskContent = document.createElement('span');
    taskContent.textContent = text;
    listItem.appendChild(taskContent);

    // 完了ボタンを作成
    const completeButton = document.createElement('button');
    completeButton.textContent = '完了';
    completeButton.classList.add('complete-btn');
    
    // 削除ボタンを作成
    const deleteButton = document.createElement('button');
    deleteButton.textContent = '削除';
    deleteButton.classList.add('delete-btn');

    // ボタンをまとめる<div>を作成（デザイン調整のため）
    const buttonDiv = document.createElement('div');
    buttonDiv.appendChild(completeButton);
    buttonDiv.appendChild(deleteButton);
    listItem.appendChild(buttonDiv);

    // 4. 完了/削除機能の追加
    
    // 完了ボタンの処理
    completeButton.addEventListener('click', () => {
        // li要素全体にcompletedクラスをトグル（切り替え）
        listItem.classList.toggle('completed'); 
    });

    // 削除ボタンの処理
    deleteButton.addEventListener('click', () => {
        // li要素をul要素から削除
        todoList.removeChild(listItem);
    });

    // リストにタスクを追加し、入力欄をクリア
    todoList.appendChild(listItem);
    todoText.value = '';
};