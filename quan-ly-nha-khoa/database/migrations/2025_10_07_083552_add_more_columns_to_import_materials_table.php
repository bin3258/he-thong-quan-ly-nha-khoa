<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void {
        Schema::table('import_materials', function (Blueprint $table) {
            $table->string('supplier')->nullable();
            $table->decimal('unit_price', 12, 2)->nullable();
            $table->string('batch_no')->nullable();
            $table->date('mfg_date')->nullable();
            $table->date('exp_date')->nullable();
            $table->text('note')->nullable();
        });
    }
    public function down(): void {
        Schema::table('import_materials', function (Blueprint $table) {
            $table->dropColumn(['supplier','unit_price','batch_no','mfg_date','exp_date','note']);
        });
    }
};

