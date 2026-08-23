<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('expenses', function (Blueprint $table) {
            $table->id();
            $table->date('expense_date');
            $table->foreignId('category_id')
                ->constrained('expense_categories')
                ->cascadeOnDelete();

            $table->string('description');
            $table->decimal('amount', 12, 2);
            $table->string('payment_method', 50);
            $table->string('reference_no', 100)->nullable();
            $table->text('notes')->nullable();

            $table->timestamps();

            $table->index('expense_date');
            $table->index('category_id');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('expenses');
    }
};
