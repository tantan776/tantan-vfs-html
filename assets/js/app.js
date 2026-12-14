(function () {
  function showToast(message) {
    var old = document.querySelector(".toast");
    if (old) old.remove();
    var toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    document.body.appendChild(toast);
    window.setTimeout(function () { toast.remove(); }, 2300);
  }

  document.querySelectorAll(".tab, .designer-tab, .component-tab").forEach(function (tab) {
    tab.addEventListener("click", function (event) {
      if (tab.getAttribute("href") && tab.getAttribute("href").charAt(0) === "#") event.preventDefault();
      var group = tab.parentElement;
      group.querySelectorAll(".active").forEach(function (item) { item.classList.remove("active"); });
      tab.classList.add("active");
      if (tab.classList.contains("tab") || tab.classList.contains("designer-tab")) showToast("已切换：" + tab.textContent.trim());
    });
  });

  var newModule = document.getElementById("new-module");
  if (newModule) newModule.addEventListener("click", function () {
    showToast("新建模块功能已就绪，下一步可接入真实业务配置。");
  });

  var palette = document.getElementById("component-palette");
  var formFields = document.getElementById("form-fields");
  if (palette && formFields) {
    document.querySelectorAll(".component-item").forEach(function (button) {
      button.addEventListener("click", function () {
        var name = button.getAttribute("data-field") || button.textContent.trim();
        var wrapper = document.createElement("div");
        wrapper.className = "form-field";
        wrapper.dataset.fieldType = name;
        var label = document.createElement("label");
        label.textContent = name;
        var input;
        if (name.indexOf("下拉") !== -1 || name === "人员" || name === "部门" || name === "日期/时间") {
          input = document.createElement("button");
          input.className = "fake-select";
          input.type = "button";
          input.textContent = "请选择　＋";
        } else {
          input = document.createElement("input");
          input.type = name === "数字" ? "number" : "text";
          input.placeholder = "请输入" + name;
        }
        wrapper.appendChild(label);
        wrapper.appendChild(input);
        formFields.appendChild(wrapper);
        showToast("已添加字段：" + name);
      });
    });
  }

  var addSection = document.getElementById("add-section");
  if (addSection) addSection.addEventListener("click", function () {
    var canvas = document.getElementById("form-canvas");
    var section = document.createElement("div");
    section.className = "form-section";
    section.innerHTML = '<div class="form-section-head"><span class="drag-handle">⠿</span><strong>新分栏</strong><span class="section-controls">⚙　♜　⌃</span></div><div class="form-fields"><div class="form-field"><label>分栏说明</label><input type="text" placeholder="请输入"></div></div>';
    canvas.insertBefore(section, addSection);
    showToast("已添加新分栏");
  });

  var save = document.getElementById("save-form");
  if (save) save.addEventListener("click", function () {
    save.textContent = "已保存";
    showToast("表单配置已在当前演示页面保存");
    window.setTimeout(function () { save.textContent = "保存"; }, 1800);
  });

  var previewButton = document.getElementById("preview-btn");
  var previewOverlay = document.getElementById("preview-overlay");
  var closePreview = document.getElementById("close-preview");
  if (previewButton && previewOverlay) {
    previewButton.addEventListener("click", function () {
      var previewFields = document.getElementById("preview-fields");
      var sourceFields = document.getElementById("form-fields");
      previewFields.innerHTML = "";
      Array.prototype.forEach.call(sourceFields.children, function (field) {
        var copy = document.createElement("div");
        copy.className = "preview-field";
        copy.textContent = field.querySelector("label").textContent;
        previewFields.appendChild(copy);
      });
      previewOverlay.hidden = false;
    });
    closePreview.addEventListener("click", function () { previewOverlay.hidden = true; });
    previewOverlay.addEventListener("click", function (event) {
      if (event.target === previewOverlay) previewOverlay.hidden = true;
    });
  }
})();